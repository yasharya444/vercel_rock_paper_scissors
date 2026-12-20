const choices = ["rock", "paper", "scissors"];
const emojis = { rock: "✊", paper: "✋", scissors: "✌️" };

let userScore = 0;
let computerScore = 0;

const userDisplay = document.getElementById("user-display");
const computerDisplay = document.getElementById("computer-display");
const userName = document.getElementById("user-name");
const computerName = document.getElementById("computer-name");
const userScoreElement = document.getElementById("user-score");
const computerScoreElement = document.getElementById("computer-score");
const resultTitle = document.getElementById("result-title");
const resultMessage = document.getElementById("result-message");

function playRound(userChoice) {
  // Same game rules as the Python version: computer randomly picks 0, 1, or 2.
  const computerChoice = choices[Math.floor(Math.random() * choices.length)];

  userDisplay.textContent = emojis[userChoice];
  computerDisplay.textContent = emojis[computerChoice];
  userName.textContent = capitalize(userChoice);
  computerName.textContent = capitalize(computerChoice);

  let result;
  if (userChoice === computerChoice) {
    result = "draw";
  } else if (
    (userChoice === "rock" && computerChoice === "scissors") ||
    (userChoice === "paper" && computerChoice === "rock") ||
    (userChoice === "scissors" && computerChoice === "paper")
  ) {
    result = "win";
  } else {
    result = "lose";
  }

  resultTitle.className = result;
  if (result === "win") {
    userScore++;
    resultTitle.textContent = "You win!";
    resultMessage.textContent = `${capitalize(userChoice)} beats ${computerChoice}. Nice round.`;
  } else if (result === "lose") {
    computerScore++;
    resultTitle.textContent = "Computer wins";
    resultMessage.textContent = `${capitalize(computerChoice)} beats ${userChoice}. Try again.`;
  } else {
    resultTitle.textContent = "It's a draw";
    resultMessage.textContent = `You both picked ${userChoice}. Great minds think alike.`;
  }

  userScoreElement.textContent = userScore;
  computerScoreElement.textContent = computerScore;
}

function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function resetGame() {
  userScore = 0;
  computerScore = 0;
  userScoreElement.textContent = "0";
  computerScoreElement.textContent = "0";
  userDisplay.innerHTML = '<span class="placeholder">?</span>';
  computerDisplay.innerHTML = '<span class="placeholder">?</span>';
  userName.textContent = "Waiting...";
  computerName.textContent = "Ready...";
  resultTitle.className = "";
  resultTitle.textContent = "Make your move";
  resultMessage.textContent = "Choose one of the three moves below to start.";
}

document.querySelectorAll(".choice-btn").forEach((button) => {
  button.addEventListener("click", () => playRound(button.dataset.choice));
});

document.getElementById("reset-btn").addEventListener("click", resetGame);
