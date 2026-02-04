const express = require("express");
const http = require("http");
const app = express();
const server = http.createServer(app);
const path = require("path");

const { Server } = require("socket.io");
const io = new Server(server);

io.on('connection', (socket) => { // connection is a built-in event
    socket.on('user-message', (payload) => {
        if (!payload || typeof payload.text !== "string") return;
        const trimmed = payload.text.trim();
        if (!trimmed) return;
        const message = {
            id: payload.id || "unknown",
            text: trimmed.slice(0, 500),
            ts: typeof payload.ts === "number" ? payload.ts : Date.now(),
        };

        console.log('user-message', message);
        // setTimeout(() => {
        //     io.emit('message', message);
        // }, 5000);
        io.emit('message', message);
    });
});

app.use(express.static(path.resolve("./public")));

app.get('/',(req,res)=>{
    return res.sendFile(path.resolve("./public/index.html"));
})

const PORT = process.env.PORT || 8000;
server.listen(PORT,()=>console.log(`server started at http://localhost:${PORT}`))
