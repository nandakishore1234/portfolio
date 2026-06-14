import { useEffect, useRef } from "react";
import { useChat } from "../../hooks/useChat";
import MessageBubble from "./MessageBubble";

function AIChatCard() {
  const { messages, input, setInput, isTyping, error, sendMessage } = useChat();

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    const focusChat = () => inputRef.current?.focus();
    window.addEventListener("focus-ai-chat", focusChat);
    return () => window.removeEventListener("focus-ai-chat", focusChat);
  }, []);

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      sendMessage();
    }
  };

  return (
    <div
      id="ai-chat-card"
      className="flex flex-col w-full max-w-full lg:max-w-[640px] lg:min-h-[520px] bg-white rounded-2xl sm:rounded-[24px] border border-gray-200/80 shadow-[0_8px_30px_rgba(0,0,0,0.06)] overflow-hidden"
    >
      {/* Header */}
      <div className="flex justify-between items-start px-4 sm:px-6 lg:px-8 pt-5 sm:pt-6 lg:pt-8 pb-4 sm:pb-5">
        <div>
          <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 tracking-tight">
            Nandakishore AI
          </h3>
          <p className="text-sm sm:text-base text-gray-400 mt-1">
            Your Personal AI Assistant
          </p>
        </div>

        <button
          type="button"
          className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200/80 transition-colors flex items-center justify-center shrink-0"
          aria-label="Voice mode"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="text-gray-500"
          >
            <path d="M4 10v4" />
            <path d="M8 7v10" />
            <path d="M12 4v16" />
            <path d="M16 7v10" />
            <path d="M20 10v4" />
          </svg>
        </button>
      </div>

      {/* Messages */}
      <div className="flex flex-col gap-3 sm:gap-4 px-4 sm:px-6 lg:px-8 pb-5 sm:pb-7 flex-1 min-h-[320px] sm:min-h-[380px] lg:min-h-[440px] max-h-[360px] sm:max-h-[420px] lg:max-h-[480px] overflow-y-auto scrollbar-hide mt-3 sm:mt-5">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}

        {isTyping && (
          <div className="self-start bg-[#f3f4f6] text-gray-500 text-sm sm:text-base px-4 sm:px-5 py-3 sm:py-4 rounded-2xl rounded-tl-md">
            Thinking... (may take 10-30 sec on CPU)
          </div>
        )}

        {error && (
          <div className="self-start bg-red-50 text-red-600 text-sm px-4 py-3 rounded-xl">
            {error}
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t border-gray-100 px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="relative">
          <input
            ref={inputRef}
            id="ai-chat-input"
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isTyping}
            className="w-full bg-white border border-gray-200 rounded-2xl pl-4 sm:pl-5 pr-12 sm:pr-14 py-3 sm:py-4 text-sm sm:text-base text-gray-800 placeholder:text-gray-400 outline-none focus:border-gray-300 focus:ring-2 focus:ring-gray-100 transition-all disabled:opacity-60"
            placeholder="Ask anything..."
          />
          <button
            type="button"
            onClick={sendMessage}
            disabled={!input.trim() || isTyping}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-blue-500 hover:text-blue-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label="Send message"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
export default AIChatCard;
