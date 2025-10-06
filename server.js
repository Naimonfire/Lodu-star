const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

app.use(express.static("public"));

let players = {};

io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);
  players[socket.id] = { position: 0 };
  io.emit("playersUpdate", players);

  socket.on("rollDice", () => {
    let dice = Math.floor(Math.random() * 6) + 1;
    players[socket.id].position += dice;
    if(players[socket.id].position > 9) players[socket.id].position = 9;
    io.emit("diceRolled", { playerId: socket.id, dice, players });
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
    delete players[socket.id];
    io.emit("playersUpdate", players);
  });
});

http.listen(process.env.PORT || 3000, () => console.log("Server running..."));
