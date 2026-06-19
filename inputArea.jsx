import React, { useState } from "react";

export default function InputArea({ onSendMessage }) {
  const [text, setText] = useState("");

  const handleSend = (e) => {
    e.preventDefault();
    onSendMessage(text);
    setText("");
  };

  return (
    <form
      onSubmit={handleSend}
      className="p-3 flex gap-2 border-t border-gray-700 bg-[#111827]"
    >
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type message..."
        className="flex-1 px-3 py-2 rounded-lg bg-[#0b1220] text-white outline-none"
      />

      <button className="bg-blue-600 text-white px-4 rounded-lg">
        Send
      </button>
    </form>
  );
}
