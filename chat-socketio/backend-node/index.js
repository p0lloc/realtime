const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*",
    },
});

io.on("connection", (socket) => {
    const name = socket.handshake.query.name;

    io.emit("msg", `${name} joined the room`);

    socket.on("msg", (msg) => {
        io.emit("msg", `${name}: ${msg}`);
    });

    socket.on("disconnect", () => {
        io.emit("msg", `${name} left the room`);
    });
});

server.listen(9000, () => {
    console.log("Listening on port 9000");
});
