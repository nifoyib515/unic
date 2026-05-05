import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Search, LogOut } from 'lucide-react'
import ChatItem from './ChatItem.jsx'

export default function Sidebar({ chats, selectedChat, onSelectChat, user, onLogout }) {
  const [search, setSearch] = useState('')

  const filtered = chats.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.lastMessage.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <aside className="sidebar">
      <motion.div
        className="sidebar-header"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <div className="brand">
          <svg width="34" height="34" viewBox="0 0 30 26" fill="none">
            <path d="M7.5 3C7.5 3 3 6.5 3 12C3 17.5 7.5 21 7.5 21C7.5 21 5.5 23 3 24.5C5.5 24.5 9 23.5 11 22C12.3 22.6 13.6 23 15 23C21.6 23 27 18.1 27 12C27 5.9 21.6 1 15 1C12.4 1 10 1.8 7.5 3Z" fill="#1185fe"/>
            <path d="M10 11C10 11 12.5 14 15 12C17.5 10 20 13 20 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="brand-name">Bluesky Messenger</span>
          {onLogout && (
            <button className="logout-btn" onClick={onLogout} title="Выйти">
              <LogOut size={14} color="rgba(255,255,255,0.35)" />
            </button>
          )}
        </div>
        <button className="new-chat-btn">
          + New Chat
        </button>
      </motion.div>

      <motion.div
        className="search-bar"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.45, delay: 0.1 }}
      >
        <Search size={13} className="search-icon" />
        <input
          type="text"
          placeholder="Search Users/Chats"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </motion.div>

      <div className="chat-list-wrapper">
        <div className="chat-list">
          <AnimatePresence>
            {filtered.map((chat, i) => (
              <motion.div
                key={chat.id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.35, delay: i * 0.05, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <ChatItem
                  chat={chat}
                  isSelected={selectedChat.id === chat.id}
                  onClick={() => onSelectChat(chat)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </aside>
  )
}
