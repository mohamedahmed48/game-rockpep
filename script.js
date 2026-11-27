
// Game scores
let playerScore = 0;
let computerScore = 0;

// Game status
let gameStarted = false;

// Available choices
const choices = ["rock", "paper", "scissors"];

// HTML elements
const playerScoreDisplay = document.getElementById("playerScore");
const computerScoreDisplay = document.getElementById("computerScore");

const resultText = document.getElementById("resultText");
const movesDisplay = document.getElementById("moves");
const instruction = document.getElementById("instruction");

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");

const choiceButtons = document.querySelectorAll(".choice");
const resultBox = document.querySelector(".result");

// Start Game
startBtn.addEventListener("click", function () {

    gameStarted = true;

    startBtn.disabled = true;
    restartBtn.disabled = false;

    choiceButtons.forEach(button => {
        button.disabled = false;
    });

    instruction.textContent = "Choose your move! 👇";
    resultText.textContent = "Game Started!";
    movesDisplay.textContent = "Your move: ? | Computer: ?";

});

// Play Game
function playGame(playerChoice) {

    // Check if game has started
    if (!gameStarted) return;

    // Computer random choice
    const randomIndex = Math.floor(Math.random() * choices.length);

    const computerChoice = choices[randomIndex];

    let result = "";

    // Check winner
    if (playerChoice === computerChoice) {

        result = "It's a Draw! 🤝";
        resultBox.className = "result draw";

    }

    else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {

        result = "You Win! 🎉";
        playerScore++;

        resultBox.className = "result win";

    }

    else {

        result = "You Lose! 🤖";
        computerScore++;

        resultBox.className = "result lose";

    }

    // Update scores
    playerScoreDisplay.textContent = playerScore;
    computerScoreDisplay.textContent = computerScore;

    // Display result
    resultText.textContent = result;

    movesDisplay.textContent =
        "Your move: " + playerChoice +
        " | Computer: " + computerChoice;

    instruction.textContent = "Choose again! 👇";

}

// Connect choice buttons
choiceButtons.forEach(button => {

    button.addEventListener("click", function () {

        const playerChoice = this.dataset.choice;

        playGame(playerChoice);

    });

});

// Restart Game
restartBtn.addEventListener("click", function () {

    playerScore = 0;
    computerScore = 0;

    playerScoreDisplay.textContent = 0;
    computerScoreDisplay.textContent = 0;

    resultText.textContent = "Game Restarted! 🔄";

    movesDisplay.textContent =
        "Your move: ? | Computer: ?";

    instruction.textContent = "Choose your move! 👇";

    resultBox.className = "result";

    // Start playing again
    gameStarted = true;

    choiceButtons.forEach(button => {
        button.disabled = false;
    });

});
