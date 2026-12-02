let Picks = 0;
const maxPicks = 6;

const input = document.getElementById("guess-input");
const button = document.getElementById("guess-button");
const message = document.getElementById("message");
const board = document.getElementById("game-board");

button.addEventListener("click", () => {
  const choice = input.value.trim().toUpperCase();
  if (Picks >= maxPicks) {
    message.textContent = `Finished!`;
    button.disabled = true;
  }
  Picks++;

  const row = document.createElement("p");
  row.textContent = choice;
  board.appendChild(row);


  input.value = "";
});
