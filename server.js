import express from "express";
import { WebSocketServer } from "ws";
import cors from "cors";

const app = express();
app.use(cors());
const PORT = process.env.PORT || 8080;

// HTTP route (for testing)
app.get("/", (req, res) => {
  res.send("Encrypt1402 WebSocket Server is Running ✅");
});

const server = app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

// WebSocket setup
const wss = new WebSocketServer({ server });

wss.on("connection", (ws) => {
  console.log("🟢 New client connected");

  ws.on("message", (message) => {
    console.log(`📩 Received: ${message}`);
    wss.clients.forEach((client) => {
      if (client.readyState === 1) client.send(message);
    });
  });

  ws.on("close", () => console.log("🔴 Client disconnected"));
});
