
import { useState, KeyboardEvent } from 'react'
import { InputGroup, InputGroupTextarea, InputGroupAddon, InputGroupText, InputGroupButton } from '../ui/input-group'
import { PaperPlaneTiltIcon, StopIcon } from '@phosphor-icons/react'

interface ChatInputProps {
  loading?: boolean
  onSend: (message: string) => void
  onStop?: () => void
}

const ChatInput = ({ onSend, loading, onStop }: ChatInputProps) => {
  const [message, setMessage] = useState('')

  const handleSend = () => {
    if (!loading && message.trim()) {
      onSend(message.trim())
      setMessage('')
    } else if (loading && onStop) {
      onStop()
    }
  }

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      if (!loading) handleSend()
    }
  }

  return (
    <div className="p-2 bg-primary dark:bg-primary/50 rounded-xl">
      <InputGroup className="bg-primary-foreground dark:bg-primary text-primary rounded-md dark:text-foreground">
        <InputGroupTextarea
          id="block-end-textarea"
          placeholder="I'm craving..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          className="text-sm md:text-sm placeholder:text-primary/50 dark:placeholder:text-foreground/50"
        />
        <InputGroupAddon align="block-end">
          <InputGroupButton
            variant="default"
            size="sm"
            className="bg-primary dark:bg-background ml-auto rounded-full size-8 group"
            onClick={handleSend}
            aria-label={loading ? "Stop" : "Send"}
          >
            {loading ? (
              <StopIcon size={16} weight="fill" />
            ) : (
              <PaperPlaneTiltIcon size={16} weight="fill" className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
            )}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

export default ChatInput;