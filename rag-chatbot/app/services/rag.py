from app.config import TOP_K
from app.services.embeddings import embed_text
from app.services.vectorstore import search_similar
from app.services.llm import generate_answer

def ask(question: str) -> dict:
    # 1. Question → vector
    query_vector = embed_text(question)

    # 2. Search Qdrant
    results = search_similar(query_vector, top_k=TOP_K)

    # 3. Build context from top chunks
    context = "\n\n".join([r["text"] for r in results])

    # 4. Gemma generates answer
    answer = generate_answer(question, context)

    return {
        "answer": answer,
        "sources": [r["text"][:100] + "..." for r in results],
    }