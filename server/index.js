const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

const activeUsers = {};

io.on("connection", (socket) => {
  console.log("✅ A user connected:", socket.id);

  socket.on("join_room", ({ username, room }) => {
    socket.join(room);
    console.log(`👤 ${username} joined room: ${room}`);

    if (!activeUsers[room]) activeUsers[room] = [];
    activeUsers[room].push({ id: socket.id, username });

    io.to(room).emit("room_users", activeUsers[room]);
    socket.to(room).emit("user_joined", `${username} joined the room`);
  });

  socket.on("send_message", (data) => {
    const messageWithTime = {
      ...data,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    socket.to(data.room).emit("receive_message", messageWithTime);
  });

  socket.on("typing", ({ username, room }) => {
    socket.to(room).emit("user_typing", username);
  });

  socket.on("disconnect", () => {
    console.log("❌ A user disconnected:", socket.id);

    for (const room in activeUsers) {
      const userIndex = activeUsers[room].findIndex((u) => u.id === socket.id);
      if (userIndex !== -1) {
        const username = activeUsers[room][userIndex].username;
        activeUsers[room].splice(userIndex, 1);

        io.to(room).emit("room_users", activeUsers[room]);
        socket.to(room).emit("user_left", `${username} left the room`);
      }
    }
  });
});

server.listen(3001, () => {
  console.log("🚀 Server running on port 3001");
});
