const express = require("express");
const http = require("http");
const app = express();
const server = http.createServer(app);
const path = require("path");

const { Server } = require("socket.io");
const io = new Server(server, {
    cors: { origin: "*" },
    pingTimeout: 60000,
});

const users = new Map();

function broadcastUserList() {
    const list = Array.from(users.values()).map(u => ({ id: u.id, name: u.name }));
    io.emit("user-list", list);
}

io.on("connection", (socket) => {

    socket.on("user-join", ({ name }) => {
        if (!name || typeof name !== "string") return;
        const safeName = name.trim().slice(0, 24) || "Guest";
        users.set(socket.id, { id: socket.id, name: safeName });

        io.emit("system-message", {
            text: `${safeName} joined the room`,
            ts: Date.now(),
        });

        broadcastUserList();
    });

    socket.on("user-message", (payload) => {
        if (!payload || typeof payload.text !== "string") return;
        const trimmed = payload.text.trim();
        if (!trimmed) return;

        const user = users.get(socket.id);
        const message = {
            id: payload.id || "unknown",
            name: user ? user.name : "Guest",
            text: trimmed.slice(0, 500),
            ts: typeof payload.ts === "number" ? payload.ts : Date.now(),
            reactions: {},
        };

        io.emit("message", message);
    });

    socket.on("typing", ({ name, isTyping }) => {
        socket.broadcast.emit("typing", { name, isTyping });
    });

    socket.on("reaction", ({ messageId, emoji, userId }) => {
        io.emit("reaction", { messageId, emoji, userId });
    });

    socket.on("disconnect", () => {
        const user = users.get(socket.id);
        if (user) {
            users.delete(socket.id);
            io.emit("system-message", {
                text: `${user.name} left the room`,
                ts: Date.now(),
            });
            broadcastUserList();
        }
    });
});

// Health check endpoint (required by most platforms)
app.get("/health", (req, res) => res.status(200).json({ status: "ok" }));

app.use(express.static(path.resolve("./public")));

app.get("/", (req, res) => {
    return res.sendFile(path.resolve("./public/index.html"));
});

const PORT = process.env.PORT || 8000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));