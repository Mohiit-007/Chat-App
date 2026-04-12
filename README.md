# 💬 Chatting Room — Real-Time Chat App

A lightweight, real-time chat application built with **Node.js**, **Express**, and **Socket.IO**. Messages sync instantly across all connected clients with zero page refreshes.

---

## 🚀 Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Server Framework | Express v5 |
| Real-Time Engine | Socket.IO v4 |
| Dev Server | Nodemon |
| Frontend | Vanilla JS + HTML/CSS |

---

## ✨ Features

### Current
- ⚡ **Real-time messaging** — messages broadcast instantly to all connected users via WebSockets
- 🆔 **Client identity** — each browser session gets a unique UUID; your own messages appear as *"You"* on the right
- 🕐 **Timestamps** — every message shows a formatted send time
- 🛡️ **Input validation** — empty messages are rejected; text is trimmed and capped at 500 characters
- 📱 **Responsive UI** — works cleanly on mobile and desktop
- 🎨 **Polished dark UI** — glassmorphism design with smooth message animations

### Suggested Feature Additions

#### 🏷️ 1. Username Support
Let users pick a display name on first visit (stored in `localStorage`). Instead of *"Guest"*, messages would show the actual name — making conversations feel personal and trackable.

#### 🟢 2. Online User Count
Show a live count of connected users in the status bar (e.g. *"3 online"*). The server emits `connection` / `disconnect` events, making this a one-liner addition.

#### ✍️ 3. Typing Indicator
Show *"Someone is typing..."* when another user is actively writing. A debounced `typing` socket event on keydown makes this seamless.

#### 🔔 4. Browser Notifications
Request notification permission on first load and fire a desktop notification when a message arrives and the tab is not focused — using the native Web Notifications API.

#### 🏠 5. Multiple Chat Rooms
Add a room selector so users can join topic-specific channels (e.g. `#general`, `#random`). Socket.IO's built-in `room` support makes this straightforward.

#### 📜 6. Message History (MongoDB)
Persist messages to a MongoDB collection and send the last 50 messages to any user who joins. Pairs perfectly with the existing MERN stack.

#### 😄 7. Emoji Reactions
Let users react to messages with emoji. A simple click-to-toggle UI on each message bubble, synced via Socket.IO.

---

## 📁 Project Structure

```
chat-app/
├── index.js          # Express server + Socket.IO event handlers
├── package.json
├── public/
│   └── index.html    # Complete frontend (HTML + CSS + JS)
└── README.md
```

---

## ⚙️ Getting Started

### Prerequisites
- Node.js >= 18

### Installation

```bash
git clone https://github.com/Mohiit-007/chat-app.git
cd chat-app
npm install
```

### Run in Development

```bash
npm run dev
```

Server starts at **http://localhost:8000**

### Run in Production

```bash
node index.js
```

---

## 🔌 Socket.IO Events

| Event | Direction | Payload | Description |
|---|---|---|---|
| `user-message` | Client → Server | `{ id, text, ts }` | User sends a message |
| `message` | Server → All Clients | `{ id, text, ts }` | Server broadcasts to everyone |

---

## 🌐 Deployment

The app is stateless and deploys easily to **Render**, **Railway**, or **Fly.io**.

Set the `PORT` environment variable if needed — it defaults to `8000`.

```bash
PORT=3000 node index.js
```

---

## 📄 License

ISC