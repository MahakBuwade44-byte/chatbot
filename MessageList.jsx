import React, { useEffect, useRef } from "react";

export default function MessageList({ messages, isTyping }) {
  const ref = useRef();

  useEffect(() => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">

      {messages.map((msg) => (
        <div
          key={msg.id}
          className={`max-w-[75%] px-4 py-2 rounded-xl text-sm ${
            msg.sender === "user"
              ? "bg-blue-600 text-white self-end"
              : "bg-gray-200 text-black self-start"
          }`}
        >
          {msg.text}
        </div>
      ))}

      {isTyping && (
        <div className="text-gray-400 text-sm">AI is typing...</div>
      )}

      <div ref={ref} />
    </div>
  );
}