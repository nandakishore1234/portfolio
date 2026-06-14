function MessageBubble({ message }) {
    const isUser = message.role === "user";
  
    return (
      <div
        className={`max-w-[92%] text-sm sm:text-base leading-relaxed px-4 sm:px-5 py-3 sm:py-4 rounded-2xl ${
          isUser
            ? "self-end bg-[#e8edff] text-gray-800 rounded-tr-md"
            : "self-start bg-[#f3f4f6] text-gray-800 rounded-tl-md"
        }`}
      >
        <p>{message.text}</p>
      </div>
    );
  }
  
  export default MessageBubble;