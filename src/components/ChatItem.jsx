import { motion } from 'motion/react'

export default function ChatItem({ chat, isSelected, onClick }) {
  return (
    <motion.div
      className={`chat-item ${isSelected ? 'chat-item--selected' : ''}`}
      onClick={onClick}
      layout
      whileHover={{ scale: 1.015 }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.22, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <div className={`avatar ${chat.avatarClass}`}>
        {chat.initials}
      </div>
      <div className="chat-item-body">
        <div className="chat-item-top">
          <span className="chat-item-name">{chat.name}</span>
          <span className="chat-item-time">{chat.time}</span>
        </div>
        {isSelected && chat.handle && (
          <motion.span
            className="chat-item-handle"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {chat.handle}
          </motion.span>
        )}
        <div className="chat-item-bottom">
          <span className="chat-item-preview">{chat.lastMessage}</span>
          {chat.unread > 0 && (
            <motion.span
              className="unread-badge"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 280, damping: 20 }}
            >
              {chat.unread}
            </motion.span>
          )}
        </div>
      </div>
    </motion.div>
  )
}
