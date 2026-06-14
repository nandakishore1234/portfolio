from pathlib import Path
from pypdf import PdfReader
from docx import Document as DocxDocument

def load_pdf(file_path: str | Path) -> str:
    reader = PdfReader(file_path)
    pages = []
    for page in reader.pages:
        text = page.extract_text()
        if text:
            pages.append(text)
    return "\n\n".join(pages)

def load_txt(file_path: str | Path) -> str:
    return Path(file_path).read_text(encoding="utf-8")

def load_docx(file_path: str | Path) -> str:
    doc = DocxDocument(file_path)
    paragraphs = [p.text for p in doc.paragraphs if p.text.strip()]
    return "\n\n".join(paragraphs)

def load_document(file_path: str | Path) -> str:
    ext = Path(file_path).suffix.lower()

    if ext == ".pdf":
        return load_pdf(file_path)
    if ext == ".txt":
        return load_txt(file_path)
    if ext == ".docx":
        return load_docx(file_path)

    raise ValueError(f"Unsupported file type: {ext}")