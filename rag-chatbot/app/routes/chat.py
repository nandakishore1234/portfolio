from fastapi import APIRouter
from app.models.schemas import ChatRequest, ChatResponse
from app.services.rag import ask
from app.database import save_message

router = APIRouter()

@router.post("/chat", response_model=ChatResponse)
def chat(request: ChatRequest):
    # Save user message
    save_message(request.session_id, "user", request.message)

    # Run RAG
    result = ask(request.message)

    # Save AI answer
    save_message(request.session_id, "assistant", result["answer"])

    return ChatResponse(
        answer=result["answer"],
        session_id=request.session_id,
    )