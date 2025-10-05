const express = require('express')
const app = express()
const server = require('http').createServer(app);
const url = require("url");

const ws = require('ws');
const wss = new ws.Server({ server: server });

let connections = [];
const textDecoder = new TextDecoder();

wss.on('connection', function connection(ws, request) {
    const query = url.parse(request.url, true).query;
    let user = { ws, name: query.name };
    connections.push(user);

    broadcast(`${user.name} joined the room`);
    ws.on('message', function incoming(message) {
        let msg = textDecoder.decode(message);
        let output = `${user.name}: ${msg}`;
        broadcast(output);
    });

    ws.on("close", () => {
        connections = connections.filter(c => c.ws == ws);
        broadcast(`${user.name} left the room`);
    })
});

function broadcast(msg) {
    connections.forEach(c => c.ws.send(msg));
}

server.listen(9000, () => console.log(`Lisening on port :9000`))