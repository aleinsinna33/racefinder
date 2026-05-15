import http from "http";
import { Server } from "socket.io";
import app from "./app.js";

const server = http.createServer(app);

const io = new Server(server, { cors: { origin: "*" } });

io.on("connection", (socket) => {
  console.log("Utente connesso:", socket.id);

  socket.on("message", (data) => {
    io.emit("message", data);
  });
});

server.listen(3001, () => {
  console.log("Backend avviato sulla porta 3001");
});
