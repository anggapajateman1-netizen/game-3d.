import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import { fileURLToPath } from "node:url";
import path from "node:path";

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: { origin: process.env.ALLOWED_ORIGIN || "*" },
  pingInterval: 25000,
  pingTimeout: 20000
});
const root = path.dirname(fileURLToPath(import.meta.url));
app.use(express.static(root));
app.get("/health", (_req, res) => res.json({
  ok: true,
  game: "Last Survivor Online",
  connectedPlayers: players.size
}));

const MAX_PLAYERS = 32;
const WORLD_LIMIT = 42;
const MAX_SPEED = 9;
const players = new Map();

io.on("connection", socket => {
  if (players.size >= MAX_PLAYERS) {
    socket.emit("server-full");
    socket.disconnect(true);
    return;
  }

  const player = {
    id: socket.id,
    x: (Math.random() - 0.5) * 8,
    z: (Math.random() - 0.5) * 8,
    rot: 0,
    name: "Player" + socket.id.slice(0, 4)
  };
  let lastMoveAt = Date.now();
  players.set(socket.id, player);
  socket.emit("welcome", { id: socket.id, players: [...players.values()] });
  socket.broadcast.emit("player-joined", player);

  socket.on("move", state => {
    if (!state || ![state.x, state.z, state.rot].every(Number.isFinite)) return;
    const now = Date.now();
    const elapsed = Math.max(0.016, Math.min((now - lastMoveAt) / 1000, 0.25));
    const dx = state.x - player.x;
    const dz = state.z - player.z;
    const distance = Math.hypot(dx, dz);
    const allowed = MAX_SPEED * elapsed + 0.35;

    if (distance > allowed) return;
    player.x = Math.max(-WORLD_LIMIT, Math.min(WORLD_LIMIT, state.x));
    player.z = Math.max(-WORLD_LIMIT, Math.min(WORLD_LIMIT, state.z));
    player.rot = Math.atan2(Math.sin(state.rot), Math.cos(state.rot));
    lastMoveAt = now;
    socket.broadcast.volatile.emit("player-moved", player);
  });

  socket.on("disconnect", () => {
    players.delete(socket.id);
    io.emit("player-left", socket.id);
  });
});

const port = Number(process.env.PORT || 3000);
httpServer.listen(port, "0.0.0.0", () => {
  console.log("Last Survivor Online running on port " + port);
});
