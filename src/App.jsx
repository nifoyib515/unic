import { useState, useRef, useEffect } from 'react'
import './App.css'
import Sidebar from './components/Sidebar.jsx'
import ChatWindow from './components/ChatWindow.jsx'
import { chats, messages } from './data.js'

export default function App() {
  const [selectedChat, setSelectedChat] = useState(chats[0])
  const [chatMessages, setChatMessages] = useState(messages)
  const [inputValue, setInputValue] = useState('')
  const videoRef = useRef(null)

  useEffect(() => {
    const vid = videoRef.current
    if (!vid) return

    const fadeIn = () => {
      vid.play()
      let start = null
      const step = (ts) => {
        if (!start) start = ts
        const prog = Math.min((ts - start) / 500, 1)
        vid.style.opacity = prog
        if (prog < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    }

    const handleTimeUpdate = () => {
      const remaining = vid.duration - vid.currentTime
      if (remaining <= 0.55 && vid.style.opacity > 0) {
        const from = parseFloat(vid.style.opacity)
        let start = null
        const step = (ts) => {
          if (!start) start = ts
          const prog = Math.min((ts - start) / 500, 1)
          vid.style.opacity = from * (1 - prog)
          if (prog < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      }
    }

    const handleEnded = () => {
      vid.style.opacity = 0
      setTimeout(() => {
        vid.currentTime = 0
        vid.play()
        let start = null
        const step = (ts) => {
          if (!start) start = ts
          const prog = Math.min((ts - start) / 500, 1)
          vid.style.opacity = prog
          if (prog < 1) requestAnimationFrame(step)
        }
        requestAnimationFrame(step)
      }, 100)
    }

    vid.addEventListener('canplay', fadeIn, { once: true })
    vid.addEventListener('timeupdate', handleTimeUpdate)
    vid.addEventListener('ended', handleEnded)

    return () => {
      vid.removeEventListener('canplay', fadeIn)
      vid.removeEventListener('timeupdate', handleTimeUpdate)
      vid.removeEventListener('ended', handleEnded)
    }
  }, [])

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
      <video
        ref={videoRef}
        className="bg-video"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_074625_a81f018a-956b-43fb-9aee-4d1508e30e6a.mp4"
        muted
        autoPlay
        playsInline
        preload="auto"
        style={{ opacity: 0 }}
      />
      <div className="bg-overlay" />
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
