from qdrant_client import QdrantClient
from qdrant_client.models import Distance, VectorParams, PointStruct, Filter, FieldCondition, MatchValue
from app.config import QDRANT_HOST, QDRANT_PORT, QDRANT_COLLECTION

_client = None

def get_client():
    global _client
    if _client is None:
        _client = QdrantClient(host=QDRANT_HOST, port=int(QDRANT_PORT))
    return _client

def create_collection(vector_size: int = 384):
    """Create Qdrant collection if it doesn't exist."""
    client = get_client()
    collections = [c.name for c in client.get_collections().collections]

    if QDRANT_COLLECTION not in collections:
        client.create_collection(
            collection_name=QDRANT_COLLECTION,
            vectors_config=VectorParams(size=vector_size, distance=Distance.COSINE),
        )
        print(f"Created collection: {QDRANT_COLLECTION}")
    else:
        print(f"Collection already exists: {QDRANT_COLLECTION}")

def upsert_chunks(chunks: list[dict]):
    """
    Save chunks to Qdrant.
    Each chunk looks like:
    {
        "id": 0,
        "text": "some resume text...",
        "vector": [0.12, -0.34, ...],
        "metadata": {"source": "Resume.pdf"}
    }
    """
    client = get_client()
    points = [
        PointStruct(
            id=chunk["id"],
            vector=chunk["vector"],
            payload={"text": chunk["text"], **chunk.get("metadata", {})},
        )
        for chunk in chunks
    ]
    client.upsert(collection_name=QDRANT_COLLECTION, points=points)

def search_similar(query_vector: list[float], top_k: int = 4) -> list[dict]:
    """Find top_k most similar chunks to the query vector."""
    client = get_client()
    results = client.query_points(
        collection_name=QDRANT_COLLECTION,
        query=query_vector,
        limit=top_k,
    )
    return [
        {"text": hit.payload["text"], "score": hit.score}
        for hit in results.points
    ]

def delete_by_document(document_id: int):
    client = get_client()
    client.delete(
        collection_name=QDRANT_COLLECTION,
        points_selector=Filter(
            must=[
                FieldCondition(
                    key="document_id",
                    match=MatchValue(value=document_id),
                )
            ]
        ),
    )