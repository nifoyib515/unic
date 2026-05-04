import { useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { MoreHorizontal, Phone, Paperclip, Smile, RotateCcw, Send } from 'lucide-react'
import Message from './Message.jsx'

export default function ChatWindow({ chat, messages, inputValue, onInputChange, onSend, onKeyDown }) {
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  return (
    <main className="chat-window liquid-glass">
      <motion.div
        className="chat-header"
        key={chat.id + '-header'}
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <div className="chat-header-left">
          <motion.div
            className={`avatar avatar--lg ${chat.avatarClass}`}
            key={chat.id + '-avatar'}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, ease: [0.34, 1.26, 0.64, 1] }}
          >
            {chat.initials}
          </motion.div>
          <div className="chat-header-info">
            <span className="chat-header-name">{chat.name}</span>
            {chat.online && (
              <span className="online-status">
                <span className="online-dot" />
                online
              </span>
            )}
          </div>
        </div>
        <div className="chat-header-actions">
          <button className="icon-btn">
            <MoreHorizontal size={18} color="rgba(255,255,255,0.45)" />
          </button>
          <button className="icon-btn">
            <Phone size={18} color="rgba(255,255,255,0.45)" />
          </button>
        </div>
      </motion.div>

      <div className="messages-area">
        <AnimatePresence initial={false}>
          {messages.map(msg => (
            <Message key={msg.id} message={msg} chat={chat} />
          ))}
        </AnimatePresence>
        <div ref={bottomRef} />
      </div>

      <motion.div
        className="message-input-bar"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <motion.button
          className="icon-btn input-icon-btn"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.92 }}
          transition={{ duration: 0.15 }}
        >
          <Paperclip size={18} color="rgba(255,255,255,0.35)" />
        </motion.button>

        <div className="input-wrapper">
          <input
            type="text"
            placeholder="Message..."
            value={inputValue}
            onChange={e => onInputChange(e.target.value)}
            onKeyDown={onKeyDown}
          />
        </div>

        <motion.button
          className="icon-btn input-icon-btn"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.92 }}
          transition={{ duration: 0.15 }}
        >
          <Smile size={18} color="rgba(255,255,255,0.35)" />
        </motion.button>
        <motion.button
          className="icon-btn input-icon-btn"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.92 }}
          transition={{ duration: 0.15 }}
        >
          <RotateCcw size={16} color="rgba(255,255,255,0.35)" />
        </motion.button>
        <motion.button
          className="send-btn"
          onClick={onSend}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.88 }}
          transition={{ type: 'spring', stiffness: 320, damping: 18 }}
        >
          <Send size={16} color="white" />
        </motion.button>
      </motion.div>
    </main>
  )
}
