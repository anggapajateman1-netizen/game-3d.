import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import { fileURLToPath } from "node:url";
import path from "node:path";

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: "*" } });
const root = path.dirname(fileURLToPath(import.meta.url));
app.use(express.static(root));
app.get("/health", (_req, res) => res.json({ ok: true, game: "Last Survivor Online" }));

const players = new Map();
io.on("connection", socket => {
  const player = { id: socket.id, x: 0, z: 0, rot: 0, name: "Player" + socket.id.slice(0, 4) };
  players.set(socket.id, player);
  socket.emit("welcome", { id: socket.id, players: [...players.values()] });
  socket.broadcast.emit("player-joined", player);
  socket.on("move", state => {
    if (!state || ![state.x, state.z, state.rot].every(Number.isFinite)) return;
    player.x = Math.max(-42, Math.min(42, state.x));
    player.z = Math.max(-42, Math.min(42, state.z));
    player.rot = state.rot;
    socket.broadcast.emit("player-moved", player);
  });
  socket.on("disconnect", () => {
    players.delete(socket.id);
    io.emit("player-left", socket.id);
  });
});
const port = Number(process.env.PORT || 3000);
httpServer.listen(port, "0.0.0.0", () => console.log("Last Survivor Online running on port " + port));
