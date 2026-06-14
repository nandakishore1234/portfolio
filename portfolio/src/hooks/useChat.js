import { useEffect, useRef, useState } from "react";
import { sendChatMessage } from "../api/chatApi";
import { getSessionId } from "../utils/session";

const INITIAL_MESSAGES = [
  {
    id: 1,
    role: "ai",
    text: "👋 Hi! I'm Nandakishore AI. Ask me anything about my skills, experience, or projects.",
  },
];

export function useChat() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState(null);

  const nextId = useRef(2);
  const sessionId = useRef(getSessionId());

  const sendMessage = async () => {
    const trimmed = input.trim();
    if (!trimmed || isTyping) return;

    setError(null);

    const userMessage = {
      id: nextId.current++,
      role: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    try {
      const data = await sendChatMessage(trimmed, sessionId.current);

      const aiMessage = {
        id: nextId.current++,
        role: "ai",
        text: data.answer,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      setError("Could not reach AI server. Is backend running on port 8000?");
    } finally {
      setIsTyping(false);
    }
  };

  return {
    messages,
    input,
    setInput,
    isTyping,
    error,
    sendMessage,
  };
}