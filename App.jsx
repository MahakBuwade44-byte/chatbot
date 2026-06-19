import React, { useState } from "react";
import MessageList from "./MessageList";
import InputArea from "./InputArea";
import { processInput } from "./chatEngine";

export default function App() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi 👋 मैं HealthGuard AI हूँ, आपकी help ke liye ready hoon!",
      sender: "bot",
    },
  ]);

  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = (text) => {
    if (!text.trim()) return;

    const userMsg = {
      id: Date.now(),
      text,
      sender: "user",
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    setTimeout(() => {
      const botMsg = {
        id: Date.now() + 1,
        text: processInput(text),
        sender: "bot",
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 800);
  };

  return (
    <div className="h-screen flex justify-center bg-[#0b1220]">

      <div className="w-full max-w-3xl flex flex-col bg-[#111827]">

        <MessageList messages={messages} isTyping={isTyping} />

        <InputArea onSendMessage={handleSendMessage} />

      </div>
    </div>
  );
}

