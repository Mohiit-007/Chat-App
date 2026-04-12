# 💬 Chatting Room

A real-time chat application built with **Node.js**, **Express**, and **Socket.io**. Multiple users can join a shared room, send messages, react with emojis, and see who's typing — all in real time.

---

## ✨ Features

- **Real-time messaging** — messages appear instantly for all connected users
- **Emoji reactions** — hover any message and react with 👍 ❤️ 😂 😮 😢 🔥
- **Typing indicator** — see when others are typing
- **Online users sidebar** — live list of everyone currently in the room
- **Join with a display name** — prompted on first visit
- **Sound notifications** — audio ping on new messages (toggleable)
- **Character counter** — 500 character limit with live countdown
- **System messages** — notifies when users join or leave

---

## 🛠 Tech Stack

- **Backend:** Node.js, Express 5, Socket.io 4
- **Frontend:** Vanilla HTML, CSS, JavaScript
- **Fonts:** DM Sans, Syne (Google Fonts)

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18 or higher

### Installation

```bash
# Clone the repository
git clone https://github.com/Mohiit-007/Chat-App.git
cd Chat-App

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:8000](http://localhost:8000) in your browser.

> For production, use `npm start` instead of `npm run dev`.

---

## 📁 Project Structure

```
chat-app/
├── public/
│   └── index.html      # Frontend (UI, styles, client-side JS)
├── index.js            # Express server + Socket.io event handlers
├── package.json
└── .gitignore
```

---

## 🌐 Deployment (Render)

This app is deployed on [Render](https://render.com).

| Setting | Value |
|---|---|
| Build Command | `npm install` |
| Start Command | `node index.js` |
| Environment | Node |

The app reads the `PORT` environment variable automatically — no extra configuration needed.

---

## 📡 Socket.io Events

| Event | Direction | Description |
|---|---|---|
| `user-join` | Client → Server | User enters the room with a display name |
| `user-list` | Server → Client | Updated list of online users |
| `user-message` | Client → Server | User sends a message |
| `message` | Server → Client | Broadcasts a message to all users |
| `reaction` | Both | Emoji reaction on a message |
| `typing` | Both | Typing indicator state |
| `system-message` | Server → Client | Join/leave notifications |

---

## 📄 License

ISC