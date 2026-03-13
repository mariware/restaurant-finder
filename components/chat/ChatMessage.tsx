import React from 'react'
import type { ChatMessage } from '@/types/chat'

interface ChatMessageProps {
  message: ChatMessage
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  return (
    <div className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
      <div 
        className={`max-w-sm ${message.role === 'user' ? 'rounded-md bg-primary text-primary-foreground' : 'text-foreground'}`} 
      >
        <div className="p-2 px-4">
          <p className="text-sm whitespace-pre-wrap">{message.content}</p>
          {message.restaurants && message.restaurants.length > 0 && (
            <div className="mt-2 space-y-2">
              <p className="text-xs">Suggested restaurants:</p>
              {message.restaurants.map((restaurant, idx) => (
                <div key={idx} className="text-xs">
                  {restaurant.name}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ChatMessage;