import { motion } from 'motion/react'
import { CheckCheck } from 'lucide-react'

export default function Message({ message, chat }) {
  const isMe = message.sender === 'me'

  return (
    <motion.div
      className={`message-row ${isMe ? 'message-row--me' : 'message-row--them'}`}
      initial={{ opacity: 0, y: 14, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {!isMe && (
        <div className={`avatar avatar--sm ${chat.avatarClass}`}>
          {chat.initials}
        </div>
      )}

      <div className="message-content">
        <motion.div
          className={`bubble ${isMe ? 'bubble--me' : 'bubble--them'}`}
          whileHover={{ scale: 1.012 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
        >
          <p className="bubble-text">{message.text}</p>
          <div className="bubble-meta">
            {message.label && (
              <span className="bubble-label">{message.label}</span>
            )}
            <span className="bubble-time">{message.time}</span>
            {isMe && (
              <span className="bubble-check">
                <CheckCheck size={13} />
              </span>
            )}
          </div>
        </motion.div>
      </div>

      {isMe && (
        <div className="avatar avatar--sm avatar--me">
          UA
        </div>
      )}
    </motion.div>
  )
}
