import './style.css'

import { io, Socket } from "socket.io-client";

let socket: Socket;

document.getElementById("button")!.addEventListener("click", () => {
  const name = (document.getElementById("name") as HTMLInputElement).value;

  socket = io("http://localhost:9000", {
    query: { name }
  });

  const messages = document.getElementById("messages");
  socket.on("msg", (msg: string) => {
    messages!.innerText += `${msg}\n`;
  });
});

document.getElementById("send")!.addEventListener("click", () => {
  const element = document.getElementById("msg") as HTMLInputElement;
  socket.emit("msg", element.value);
});
