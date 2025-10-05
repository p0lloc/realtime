let pc: RTCPeerConnection;
let dc: RTCDataChannel;

const localDesc = document.getElementById("localDesc") as HTMLTextAreaElement;
const remoteDesc = document.getElementById("remoteDesc") as HTMLTextAreaElement;
const sendInput = document.getElementById("sendInput") as HTMLInputElement;
const sendBtn = document.getElementById("sendBtn") as HTMLButtonElement;
const messages = document.getElementById("messages") as HTMLDivElement;
const offerBtn = document.getElementById("offerBtn") as HTMLButtonElement;
const answerBtn = document.getElementById("answerBtn") as HTMLButtonElement;
const remoteBtn = document.getElementById("remoteBtn") as HTMLButtonElement;

function logMessage(from: string, msg: string) {
  messages.innerText += `${from}: ${msg}`;
}

async function createConnection() {
  pc = new RTCPeerConnection();

  pc.onicecandidate = () => {
    if (pc.localDescription) {
      localDesc.value = JSON.stringify(pc.localDescription);
    }
  };

  pc.ondatachannel = (event) => {
    dc = event.channel;
    dc.onmessage = (e) => logMessage("Peer", e.data);
  };
}

async function makeOffer() {
  await createConnection();
  dc = pc.createDataChannel("chat");
  dc.onmessage = (e) => logMessage("Peer", e.data);

  const offer = await pc.createOffer();
  await pc.setLocalDescription(offer);
}

async function makeAnswer() {
  await createConnection();

  const offer = JSON.parse(remoteDesc.value);
  await pc.setRemoteDescription(offer);

  const answer = await pc.createAnswer();
  await pc.setLocalDescription(answer);
}

async function setRemote() {
  const answer = JSON.parse(remoteDesc.value);
  await pc.setRemoteDescription(answer);
}

function sendMessage() {
  const msg = sendInput.value;
  if (dc && dc.readyState === "open") {
    dc.send(msg);
    logMessage("Me", msg);
    sendInput.value = "";
  }
}

offerBtn.addEventListener("click", makeOffer);
answerBtn.addEventListener("click", makeAnswer);
remoteBtn.addEventListener("click", setRemote);
sendBtn.addEventListener("click", sendMessage);
