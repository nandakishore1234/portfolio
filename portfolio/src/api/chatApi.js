import { API_BASE_URL } from "../config/api";

export async function sendChatMessage(message, sessionId) {
  const response = await fetch(`${API_BASE_URL}/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message,
      session_id: sessionId,
    }),
  });

  if (!response.ok) {
    throw new Error(`Chat API failed: ${response.status}`);
  }

  const data = await response.json();

  return {
    answer: data.answer,
    sessionId: data.session_id,
  };
}