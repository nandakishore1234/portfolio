from pathlib import Path

from app.config import CHUNK_SIZE, CHUNK_OVERLAP
from app.services.loader import load_document
from app.services.embeddings import embed_texts
from app.services.vectorstore import create_collection, upsert_chunks, delete_by_document

def chunk_text(text: str, chunk_size: int, overlap: int) -> list[str]:
    chunks = []
    start = 0
    while start < len(text):
        end = start + chunk_size
        chunks.append(text[start:end])
        start = end - overlap
    return chunks

def ingest_document(document_id: int, file_path: Path, filename: str) -> int:
    raw_text = load_document(file_path)

    if not raw_text.strip():
        return 0

    chunks = chunk_text(raw_text, CHUNK_SIZE, CHUNK_OVERLAP)
    vectors = embed_texts(chunks)
    create_collection(vector_size=len(vectors[0]))

    records = [
        {
            "id": document_id * 10000 + i,
            "text": chunk,
            "vector": vectors[i],
            "metadata": {
                "source": filename,
                "document_id": document_id,
                "chunk_index": i,
            },
        }
        for i, chunk in enumerate(chunks)
    ]

    upsert_chunks(records)
    return len(chunks)

def remove_document_vectors(document_id: int):
    delete_by_document(document_id)