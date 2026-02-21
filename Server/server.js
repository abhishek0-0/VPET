import express from "express";
import { Server } from "socket.io";
import { createServer } from "http";
import cors from "cors";

const port = 3000;

const app = express();
const server = createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true,
  },
});

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true,
  })
);

// Simple test route
app.get("/", (req, res) => {
  res.send("hello world welcome to vp game");
});

// 👉 NEW DATA STRUCTURES
const waitingRandomPlayers = [];           // for Random mode
const rooms = new Map();                  // roomCode -> [socket1, socket2]

// helper: pair two sockets into a room and assign roles
function pairPlayers(player1, player2, roomId) {
  player1.join(roomId);
  player2.join(roomId);

  player1.emit("assign-role", { role: "player1", roomId });
  player2.emit("assign-role", { role: "player2", roomId });

  console.log(`Paired ${player1.id} and ${player2.id} in room ${roomId}`);
}

// helper: remove socket from random queue
function removeFromRandomQueue(socket) {
  const index = waitingRandomPlayers.indexOf(socket);
  if (index !== -1) {
    waitingRandomPlayers.splice(index, 1);
  }
}

// helper: remove socket from any half-filled room
// it removes the disconnecting socket from any waiting (not full) room it was in.
// if that room becomes empty after removal, it deletes the room entirely.
function removeFromRooms(socket) {
  for (const [code, sockets] of rooms.entries()) {
    const idx = sockets.indexOf(socket);
    if (idx !== -1) {
      sockets.splice(idx, 1);
      if (sockets.length === 0) {
        rooms.delete(code);
      } else {
        rooms.set(code, sockets);
      }
      console.log(`Socket ${socket.id} removed from room code ${code}`);
      break;
    }
  }
}

// ✅ Socket.IO connection
io.on("connection", (socket) => {
  console.log("User connected", "ID", socket.id);

  // 1) RANDOM MODE
  socket.on("join-random", () => {
    console.log(`Socket ${socket.id} requested RANDOM mode`);
    // add to waiting queue
    waitingRandomPlayers.push(socket);

    // if at least 2 players, pair first two
    if (waitingRandomPlayers.length >= 2) {
      const player1 = waitingRandomPlayers.shift();
      const player2 = waitingRandomPlayers.shift();

      const roomId = `room-random-${player1.id}-${player2.id}`;
      pairPlayers(player1, player2, roomId);
    }
  });

  // 2) ROOM MODE (play with friend)
  socket.on("join-room", (roomCodeRaw) => {
    const roomCode = String(roomCodeRaw || "").trim().toUpperCase();
    if (!roomCode) {
      console.log(`Socket ${socket.id} tried to join room with empty code`);
      return;
    }

    console.log(`Socket ${socket.id} requested ROOM mode, code = ${roomCode}`);

    const existing = rooms.get(roomCode) || [];

    if (existing.length === 0) {
      // first player in this room
      rooms.set(roomCode, [socket]);
      console.log(`Socket ${socket.id} waiting in room ${roomCode}`);
      // optional: you could emit "room-waiting" here if you want
    } else if (existing.length === 1) {
      const otherPlayer = existing[0];

      // room now full, remove from map
      rooms.delete(roomCode);

      const roomId = `room-${roomCode}`;
      pairPlayers(otherPlayer, socket, roomId);
    } else {
      // already has 2 players, reject (basic safety)
      console.log(`Room ${roomCode} is full, rejecting ${socket.id}`);
      socket.emit("room-full", { roomCode });
    }
  });

  // 3) Player 1 sends data to Player 2
  socket.on("player1-data", ({ roomId, selectedImage, disguiseDataa }) => {
    console.log(
      `Received player1-data from ${socket.id} for room ${roomId}`
    );
    socket.to(roomId).emit("player1-data", { selectedImage, disguiseDataa });
  });


    // 4) Player 2 sends final guess result to Player 1
  socket.on("guess-result", ({ roomId, isCorrect }) => {
      console.log(
        `Received guess-result from ${socket.id} for room ${roomId}: isCorrect=${isCorrect}`
      );
  
      // send result to the other player in that room (Player 1)
      socket.to(roomId).emit("guess-result", { isCorrect });
    });
  

  // 5) Disconnect cleanup
  socket.on("disconnect", () => {
    console.log("User disconnected", socket.id);

    // Remove from random queue if still waiting
    removeFromRandomQueue(socket);

    // Remove from half-filled room if they were there
    removeFromRooms(socket);

    // If you want, you can also notify opponent in a full room,
    // but for now we keep it simple.


    
  });


  



});

// ✅ Start HTTP server
server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
