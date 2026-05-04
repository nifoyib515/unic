import { useState } from 'react'
import './App.css'
import Sidebar from './components/Sidebar.jsx'
import ChatWindow from './components/ChatWindow.jsx'
import { chats, messages } from './data.js'

export default function App() {
  const [selectedChat, setSelectedChat] = useState(chats[0])
  const [chatMessages, setChatMessages] = useState(messages)
  const [inputValue, setInputValue] = useState('')

  const handleSend = () => {
    if (!inputValue.trim()) return
    const newMsg = {
      id: Date.now(),
      chatId: selectedChat.id,
      text: inputValue.trim(),
      sender: 'me',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'delivered',
    }
    setChatMessages(prev => [...prev, newMsg])
    setInputValue('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const currentMessages = chatMessages.filter(m => m.chatId === selectedChat.id)

  return (
    <div className="app-wrapper">
      <div className="messenger">
        <Sidebar
          chats={chats}
          selectedChat={selectedChat}
          onSelectChat={setSelectedChat}
        />
        <ChatWindow
          chat={selectedChat}
          messages={currentMessages}
          inputValue={inputValue}
          onInputChange={setInputValue}
          onSend={handleSend}
          onKeyDown={handleKeyDown}
        />
      </div>
    </div>
  )
}
