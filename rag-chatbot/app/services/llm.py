import ollama
from app.config import OLLAMA_BASE_URL, OLLAMA_MODEL

def generate_answer(question: str, context: str) -> str:
    """
    Send question + retrieved resume chunks to Gemma.
    Gemma must answer ONLY from the context.
    """
    prompt = f"""You are Nandakishore's portfolio AI assistant.
Answer the user's question using ONLY the context below.
RULES:
- Do NOT calculate or add years from dates.
- Do NOT count education years as work experience.
- For experience questions: quote job titles and date ranges from the context.
- If total years is explicitly written in the context, use that exact number.
- If total years is NOT explicitly written, say: "Based on my roles from [dates], I have professional experience since July 2021" — do not invent a number.
- If the answer is not in the context, say "I don't have that information in my portfolio data."
- Keep answer to 2-4 sentences. No bullet lists unless asked.
- Contact details include email address, phone number, and location if they appear in the context.

CONTEXT:
{context}

USER QUESTION:
{question}

ANSWER:"""

    client = ollama.Client(host=OLLAMA_BASE_URL)
    response = client.generate(model=OLLAMA_MODEL, prompt=prompt,options={
        "num_predict": 100,   # max tokens to generate (shorter = faster)
        "temperature": 0.1,
        "num_thread": 8,   # more focused answers
    },)
    return response["response"].strip()