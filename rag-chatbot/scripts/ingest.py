import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent.parent))

from app.config import CHUNK_SIZE, CHUNK_OVERLAP
from app.services.loader import load_pdf
from app.services.embeddings import embed_texts
from app.services.vectorstore import create_collection, upsert_chunks

def chunk_text(text: str, chunk_size: int, overlap: int) -> list[str]:
    chunks = []
    start = 0
    while start < len(text):
        end = start + chunk_size
        chunks.append(text[start:end])
        start = end - overlap
    return chunks

def main():
    pdf_path = Path(__file__).parent.parent / "data" / "Resume.pdf"
    raw_text = load_pdf(pdf_path)
    print(f"Extracted {len(raw_text)} characters from PDF")

    chunks = chunk_text(raw_text, CHUNK_SIZE, CHUNK_OVERLAP)
    print(f"Created {len(chunks)} chunks")

    vectors = embed_texts(chunks)
    create_collection(vector_size=len(vectors[0]))

    records = [
        {
            "id": i,
            "text": chunk,
            "vector": vectors[i],
            "metadata": {"source": "Resume.pdf", "chunk_index": i},
        }
        for i, chunk in enumerate(chunks)
    ]

    upsert_chunks(records)
    print("Done! Resume is now in Qdrant.")

if __name__ == "__main__":
    main()