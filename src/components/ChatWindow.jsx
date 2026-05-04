import { useRef, useEffect } from 'react'
import { MoreHorizontal, Phone, Paperclip, Smile, RotateCcw, Send } from 'lucide-react'
import Message from './Message.jsx'

export default function ChatWindow({ chat, messages, inputValue, onInputChange, onSend, onKeyDown }) {
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <main className="chat-window">
      <div className="chat-header">
        <div className="chat-header-left">
          <div className="avatar avatar--lg" style={{ background: chat.color }}>
            {chat.initials}
          </div>
          <div className="chat-header-info">
            <span className="chat-header-name">{chat.name}</span>
            {chat.online && <span className="online-status">online</span>}
          </div>
        </div>
        <div className="chat-header-actions">
          <button className="icon-btn">
            <MoreHorizontal size={20} color="#6b7280" />
          </button>
          <button className="icon-btn">
            <Phone size={20} color="#6b7280" />
          </button>
        </div>
      </div>

      <div className="messages-area">
        {messages.map(msg => (
          <Message key={msg.id} message={msg} chat={chat} />
        ))}
        <div ref={bottomRef} />
      </div>

      <div className="message-input-bar">
        <button className="icon-btn input-icon-btn">
          <Paperclip size={20} color="#9ca3af" />
        </button>
        <div className="input-wrapper">
          <input
            type="text"
            placeholder="Message..."
            value={inputValue}
            onChange={e => onInputChange(e.target.value)}
            onKeyDown={onKeyDown}
          />
        </div>
        <button className="icon-btn input-icon-btn">
          <Smile size={20} color="#9ca3af" />
        </button>
        <button className="icon-btn input-icon-btn">
          <RotateCcw size={18} color="#9ca3af" />
        </button>
        <button className="send-btn" onClick={onSend}>
          <Send size={18} color="white" />
        </button>
      </div>
    </main>
  )
}
