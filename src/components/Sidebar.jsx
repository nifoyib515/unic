import { useState } from 'react'
import { Search, Plus } from 'lucide-react'
import ChatItem from './ChatItem.jsx'

export default function Sidebar({ chats, selectedChat, onSelectChat }) {
  const [search, setSearch] = useState('')

  const filtered = chats.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.lastMessage.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="brand">
          <svg width="26" height="26" viewBox="0 0 30 26" fill="none">
            <path d="M7.5 3C7.5 3 3 6.5 3 12C3 17.5 7.5 21 7.5 21C7.5 21 5.5 23 3 24.5C5.5 24.5 9 23.5 11 22C12.3 22.6 13.6 23 15 23C21.6 23 27 18.1 27 12C27 5.9 21.6 1 15 1C12.4 1 10 1.8 7.5 3Z" fill="#1185fe"/>
            <path d="M10 11C10 11 12.5 14 15 12C17.5 10 20 13 20 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="brand-name">Bluesky Messenger</span>
        </div>
        <button className="new-chat-btn">
          <Plus size={15} strokeWidth={2.8} />
          + New Chat
        </button>
      </div>

      <div className="search-bar">
        <Search size={14} className="search-icon" />
        <input
          type="text"
          placeholder="Search Users/Chats"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      <div className="chat-list">
        {filtered.map(chat => (
          <ChatItem
            key={chat.id}
            chat={chat}
            isSelected={selectedChat.id === chat.id}
            onClick={() => onSelectChat(chat)}
          />
        ))}
      </div>
    </aside>
  )
}
