import { Restaurant } from "./restaurant"

export type MessageRole = "user" | "assistant"

export interface ChatMessage {
  id: string
  role: MessageRole
  content: string
  restaurants?: Restaurant[]
}