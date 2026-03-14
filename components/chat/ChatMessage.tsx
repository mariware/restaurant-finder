import type { ChatMessage } from '@/types/chat'
import ChatRestaurantList from './ChatRestaurantList'

interface ChatMessageProps {
  message: ChatMessage
}

const ChatMessage = ({ message }: ChatMessageProps) => {
  return (
    <div className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-sm ${message.role === 'user' ? 'rounded-md bg-primary text-primary-foreground' : 'text-foreground'}`}
      >
        <div className="p-2 px-4">
          <p className="text-sm whitespace-pre-wrap">{message.content}</p>
          {message.restaurants && message.restaurants.length > 0 &&
            <ChatRestaurantList restaurants={message.restaurants!} />
          }
        </div>
      </div>
    </div>
  )
}

export default ChatMessage;