import './style.css'

let websocket: WebSocket;

document.getElementById("button")!.addEventListener("click", () => {
  const name = (document.getElementById("name") as HTMLInputElement).value;

  websocket = new WebSocket(`ws://localhost:9000/?name=${name}`);
  const messages = document.getElementById("messages");

  websocket.addEventListener("message", (m) => {
    messages!.innerText += `${m.data}\n`;
  })
});

document.getElementById("send")!.addEventListener("click", () => {
  let element = (document.getElementById("msg") as HTMLInputElement);
  websocket.send(element.value);
})