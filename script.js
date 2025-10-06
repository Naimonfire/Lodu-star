const socket = io();
const cells = document.querySelectorAll(".cell");
const rollDiceBtn = document.getElementById("rollDice");
const diceResult = document.getElementById("diceResult");
const playersList = document.getElementById("playersList");

let playerId = null;
let players = {};

socket.on("connect", () => { playerId = socket.id; });

rollDiceBtn.addEventListener("click", () => socket.emit("rollDice"));

socket.on("diceRolled", (data) => {
  diceResult.textContent = data.dice;
  players = data.players;
  updateBoard();
});

socket.on("playersUpdate", (data) => { players = data; updateBoard(); });

function updateBoard() {
  cells.forEach(cell => cell.innerHTML = "");
  for (let id in players) {
    let pos = players[id].position;
    if(pos < cells.length) {
      let playerDiv = document.createElement("div");
      playerDiv.classList.add("player");
      playerDiv.style.backgroundColor = id === playerId ? "red" : "green";
      cells[pos].appendChild(playerDiv);
    }
  }
  playersList.innerHTML = "";
  for (let id in players) {
    let p = document.createElement("p");
    p.textContent = `${id === playerId ? "You" : "Player"}: ${players[id].position}`;
    playersList.appendChild(p);
  }
}
