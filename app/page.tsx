"use client"

import ChatContainer from "@/components/chat/ChatContainer";
import { ChatMessage } from "@/types/chat"
import { useState, useEffect } from "react"

export default function Page() {

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);

  // This is temporary. Fix the actual implementation later.
  const uuid = () => crypto.randomUUID();
  const onSend = (message: string) => {
    setMessages(prev => [
      ...prev,
      {
        id: uuid(),
        role: 'user',
        content: message
      }
    ]);
  };

  // This is temporary. Fix the actual implementation later.
  useEffect(() => {
    setMessages([
      {
        id: "1",
        role: "user",
        content: "Find cheap sushi in Los Angeles."
      },
      {
        id: "2",
        role: "assistant",
        content: "Here are some options:",
        restaurants: [{
          name: "Sushi Bar, LA"
        }]
      }
    ]);
  }, []);

  return (
    <div className="flex flex-col h-dvh items-center justify-center p-4 bg-background text-foreground text-sm">
      <ChatContainer messages={messages} loading={true} onSend={onSend} />
    </div>
  )
}
