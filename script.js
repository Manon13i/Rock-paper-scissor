const choices = ["rock", "paper", "scissors"];
const buttons = document.querySelectorAll(".choice");

const playerDisplay = document.getElementById("player-choice");
const computerDisplay = document.getElementById("computer-choice");
const winnerDisplay = document.getElementById("winner");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const playerChoice = button.getAttribute("data-choice");
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    playerDisplay.textContent = `Player: ${playerChoice}`;
    computerDisplay.textContent = `Computer: ${computerChoice}`;
    winnerDisplay.textContent = `Winner: ${getWinner(playerChoice, computerChoice)}`;
  });
});

function getWinner(player, computer) {
  if (player === computer) return "It's a tie!";
  if (
    (player === "rock" && computer === "scissors") ||
    (player === "paper" && computer === "rock") ||
    (player === "scissors" && computer === "paper")
  ) {
    return "You!";
  } else {
    return "Computer!";
  }
}
