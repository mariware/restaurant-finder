import ChatMessage from './ChatMessage'
import ChatInput from './ChatInput'
import { useAutoScroll } from '@/hooks/useAutoScroll'

interface ChatContainerProps {
  messages: ChatMessage[]
  loading: boolean
  onSend: (message: string) => void
}

const ChatContainer = ({ messages, loading, onSend }: ChatContainerProps) => {
  const containerRef = useAutoScroll([messages])

  return (
    <div className="flex flex-col h-screen w-full md:max-w-md lg:max-w-lg xl:max-w-xl md:mx-auto">
      {/* Conversation History */}
      <div ref={containerRef} className="flex-1 w-full mb-8 overflow-y-auto p-4 space-y-2 scrollbar-hide">
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
        
        {/* Typing Indicator */}
        {loading && (
          <div className="flex justify-start px-4">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
          </div>
        )}
      </div>
      
      <ChatInput onSend={onSend} />
    </div>
  )
}

export default ChatContainer