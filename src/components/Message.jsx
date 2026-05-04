import { Check, CheckCheck } from 'lucide-react'

export default function Message({ message, chat }) {
  const isMe = message.sender === 'me'

  return (
    <div className={`message-row ${isMe ? 'message-row--me' : 'message-row--them'}`}>
      {!isMe && (
        <div className="avatar avatar--sm" style={{ background: chat.color }}>
          {chat.initials}
        </div>
      )}

      <div className="message-content">
        <div className={`bubble ${isMe ? 'bubble--me' : 'bubble--them'}`}>
          <p className="bubble-text">{message.text}</p>
          <div className="bubble-meta">
            {message.label && (
              <span className="bubble-label">{message.label}</span>
            )}
            <span className="bubble-time">{message.time}</span>
            {isMe && (
              <span className="bubble-check">
                <CheckCheck size={14} />
              </span>
            )}
          </div>
        </div>
      </div>

      {isMe && (
        <div className="avatar avatar--sm avatar--me">
          UA
        </div>
      )}
    </div>
  )
}
