export default function ChatItem({ chat, isSelected, onClick }) {
  return (
    <div
      className={`chat-item ${isSelected ? 'chat-item--selected' : ''}`}
      onClick={onClick}
    >
      <div className="avatar" style={{ background: chat.color }}>
        {chat.initials}
      </div>
      <div className="chat-item-body">
        <div className="chat-item-top">
          <span className="chat-item-name">{chat.name}</span>
          <span className="chat-item-time">{chat.time}</span>
        </div>
        {isSelected && chat.handle && (
          <span className="chat-item-handle">{chat.handle}</span>
        )}
        <div className="chat-item-bottom">
          <span className="chat-item-preview">{chat.lastMessage}</span>
          {chat.unread > 0 && (
            <span className="unread-badge">{chat.unread}</span>
          )}
        </div>
      </div>
    </div>
  )
}
