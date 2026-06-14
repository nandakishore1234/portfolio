import shutil
from pathlib import Path

from fastapi import APIRouter, Depends, HTTPException, UploadFile, File
from sqlalchemy.orm import Session

from app.config import UPLOAD_DIR
from app.database import get_db, AdminUser, Document
from app.auth.password import verify_password
from app.auth.jwt import create_access_token
from app.auth.dependencies import get_current_admin
from app.services.ingest_service import ingest_document, remove_document_vectors
from app.models.schemas import (
    LoginRequest,
    LoginResponse,
    DocumentResponse,
    UploadResponse,
)

router = APIRouter(prefix="/admin", tags=["admin"])

# Allowed file types for upload
ALLOWED_EXTENSIONS = {".pdf", ".txt", ".docx"}

@router.post("/login", response_model=LoginResponse)
def login(request: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(AdminUser).filter(
        AdminUser.username == request.username,
        AdminUser.is_active == True,
    ).first()

    if not user or not verify_password(request.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid username or password")

    token = create_access_token(user.username)
    return LoginResponse(access_token=token, token_type="bearer")

@router.get("/documents", response_model=list[DocumentResponse])
def list_documents(
    db: Session = Depends(get_db),
    admin: AdminUser = Depends(get_current_admin),
):
    return db.query(Document).order_by(Document.created_at.desc()).all()

@router.post("/documents", response_model=UploadResponse)
async def upload_document(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    admin: AdminUser = Depends(get_current_admin),
):
    if not file.filename:
        raise HTTPException(status_code=400, detail="No file provided")

    ext = Path(file.filename).suffix.lower()

    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail="Only PDF, TXT, and DOCX files are allowed",
        )

    upload_path = Path(UPLOAD_DIR)
    upload_path.mkdir(parents=True, exist_ok=True)

    doc = Document(
        filename=file.filename,
        file_path="",
        file_type=ext.replace(".", ""),
    )
    db.add(doc)
    db.commit()
    db.refresh(doc)

    save_path = upload_path / f"{doc.id}_{file.filename}"

    try:
        with open(save_path, "wb") as f:
            shutil.copyfileobj(file.file, f)

        doc.file_path = str(save_path)
        chunk_count = ingest_document(doc.id, save_path, file.filename)
        doc.chunk_count = chunk_count
        db.commit()

        return UploadResponse(
            message="Uploaded and indexed successfully",
            document_id=doc.id,
            chunks=chunk_count,
        )
    except Exception as e:
        db.delete(doc)
        db.commit()
        if save_path.exists():
            save_path.unlink()
        raise HTTPException(status_code=500, detail=f"Ingest failed: {str(e)}")

@router.delete("/documents/{document_id}")
def delete_document(
    document_id: int,
    db: Session = Depends(get_db),
    admin: AdminUser = Depends(get_current_admin),
):
    doc = db.query(Document).filter(Document.id == document_id).first()

    if not doc:
        raise HTTPException(status_code=404, detail="Document not found")

    remove_document_vectors(document_id)
    Path(doc.file_path).unlink(missing_ok=True)
    db.delete(doc)
    db.commit()

    return {"message": "Document deleted from disk, database, and Qdrant"}