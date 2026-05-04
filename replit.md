# Bluesky Messenger

A pixel-perfect React clone of the Bluesky Messenger UI.

## Stack

- React 19 + Vite (ESM)
- lucide-react for icons
- Pure CSS (no framework)

## Structure

```
src/
  App.jsx          — root component, state management
  App.css          — all component styles
  index.css        — global reset & body styles
  data.js          — mock chat & message data
  components/
    Sidebar.jsx    — left panel with brand, new chat button, search, chat list
    ChatItem.jsx   — individual chat row in sidebar
    ChatWindow.jsx — right panel with header, messages, input bar
    Message.jsx    — individual message bubble (sent/received)
```

## Running

The workflow runs:
```
npm run dev
```
Served on port 5000 via Vite dev server (host: 0.0.0.0).

## Deployment

Configured as static deployment with `npm run build` and `publicDir = "dist"`.
