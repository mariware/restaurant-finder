import React from 'react'
import { InputGroup, InputGroupTextarea, InputGroupAddon, InputGroupText, InputGroupButton } from '../ui/input-group'
import { PaperPlaneTiltIcon } from '@phosphor-icons/react'

interface ChatInputProps {
  onSend: (message: string) => void
}

const ChatInput: React.FC<ChatInputProps> = ({ onSend }) => {
  const [message, setMessage] = React.useState('')

  const handleSend = () => {
    if (message.trim()) {
      onSend(message.trim())
      setMessage('')
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="p-2 bg-primary dark:bg-primary/50 rounded-xl mb-4">
      <InputGroup className="bg-primary-foreground dark:bg-primary text-primary rounded-md dark:text-foreground">
        <InputGroupTextarea
          id="block-end-textarea"
          placeholder="What are you craving?"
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
            aria-label="Send">
            <PaperPlaneTiltIcon size={16} weight="fill" className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

export default ChatInput;