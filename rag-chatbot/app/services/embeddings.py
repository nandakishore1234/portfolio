from sentence_transformers import SentenceTransformer
from app.config import EMBEDDING_MODEL

_model = None

def get_model():
    global _model
    if _model is None:
        _model = SentenceTransformer(EMBEDDING_MODEL)
    return _model

def embed_text(text: str) -> list[float]:
    """One text → one vector (used for user questions)."""
    model = get_model()
    vector = model.encode(text)
    return vector.tolist()

def embed_texts(texts: list[str]) -> list[list[float]]:
    """Many texts → many vectors (used during ingest)."""
    model = get_model()
    vectors = model.encode(texts)
    return [v.tolist() for v in vectors]