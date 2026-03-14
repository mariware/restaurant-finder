"use client"

import ChatContainer from "@/components/chat/ChatContainer";
import { ChatMessage } from "@/types/chat"
import { useState, useEffect } from "react"

export default function Page() {

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null)

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return
    setError(null)

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: text
    }

    setMessages(prev => [...prev, userMessage])
    setLoading(true)

    try {
      const res = await fetch(
        `/api/execute?message=${encodeURIComponent(text)}&code=pioneerdevai`
      )
      if (!res.ok) {
        throw new Error("Request failed.")
      }

      const data = await res.json()

      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.message ? data.message : "",
        restaurants: data.restaurants ? data.restaurants : []
      }

      setMessages(prev => [...prev, assistantMessage])
    } catch (err) {
      setError("Something went wrong while fetching restaurants.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-dvh items-center justify-center p-4 bg-background text-foreground text-sm">
      <ChatContainer messages={messages} loading={loading} onSend={handleSendMessage} />
    </div>
  )
}
