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
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <path
              d="M14 4C9.58 4 6 7.58 6 12C6 14.84 7.42 17.35 9.6 18.86C9.6 18.86 8 20 6 22C8.5 22 11.2 20.8 12.5 19.8C12.98 19.9 13.49 20 14 20C18.42 20 22 16.42 22 12C22 7.58 18.42 4 14 4Z"
              fill="#1a8cff"
            />
            <path
              d="M10 11.5C10 11.5 12 14 14 12.5C16 11 18 13.5 18 13.5"
              stroke="white"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
          <span className="brand-name">Bluesky Messenger</span>
        </div>
        <button className="new-chat-btn">
          <Plus size={16} strokeWidth={2.5} />
          New Chat
        </button>
      </div>

      <div className="search-bar">
        <Search size={15} className="search-icon" />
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
