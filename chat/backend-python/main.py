from fastapi import FastAPI, WebSocket, WebSocketDisconnect
import uvicorn

app = FastAPI()

connections = []

@app.websocket("/")
async def websocket_endpoint(ws: WebSocket):
    await ws.accept()
    name = ws.query_params.get("name", "Anonymous")
    connections.append((ws, name))

    await broadcast(f"{name} joined the room")

    try:
        while True:
            msg = await ws.receive_text()
            await broadcast(f"{name}: {msg}")
    except WebSocketDisconnect:
        connections.remove((ws, name))
        await broadcast(f"{name} left the room")

async def broadcast(msg: str):
    for conn, _ in connections:
        await conn.send_text(msg)

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=9000)
