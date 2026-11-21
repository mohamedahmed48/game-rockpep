* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: linear-gradient(135deg, #141e30, #243b55);
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 20px;
}

.game-container {
    background: white;
    color: #222;
    width: 100%;
    max-width: 500px;
    padding: 35px 25px;
    border-radius: 20px;
    text-align: center;
    box-shadow: 0 15px 40px rgba(0,0,0,0.3);
}

h1 {
    color: #243b55;
    margin-bottom: 10px;
}

.subtitle {
    color: #777;
    margin-bottom: 30px;
}

.score-board {
    display: flex;
    justify-content: space-around;
    background: #f1f5f9;
    padding: 20px;
    border-radius: 15px;
    margin-bottom: 30px;
}

.score-board h2 {
    font-size: 35px;
    color: #2563eb;
}

.score-board p {
    color: #555;
    font-weight: bold;
}

h3 {
    margin-bottom: 20px;
}

.choices {
    display: flex;
    justify-content: center;
    gap: 15px;
    flex-wrap: wrap;
}

.choice {
    width: 100px;
    height: 100px;
    border: 2px solid #dbeafe;
    border-radius: 15px;
    background: #eff6ff;
    font-size: 45px;
    cursor: pointer;
    transition: 0.3s;
}

.choice:hover {
    background: #2563eb;
    transform: translateY(-7px);
}

.result {
    margin-top: 30px;
    padding: 20px;
    background: #f1f5f9;
    border-radius: 15px;
}

.result h2 {
    color: #2563eb;
    margin-bottom: 10px;
}

.result p {
    color: #555;
}

#reset {
    margin-top: 25px;
    padding: 12px 30px;
    border: none;
    background: #ef4444;
    color: white;
    border-radius: 8px;
    cursor: pointer;
    font-size: 16px;
    transition: 0.3s;
}

#reset:hover {
    background: #dc2626;
}

@media (max-width: 400px) {
    .choice {
        width: 75px;
        height: 75px;
        font-size: 35px;
    }
}

// Scores
let playerScore = 0;
let computerScore = 0;

// Available choices (Array)
const choices = ["rock", "paper", "scissors"];

// Game function
function playGame(playerChoice) {

    // Computer chooses randomly
    const randomIndex = Math.floor(Math.random() * choices.length);

    const computerChoice = choices[randomIndex];

    let result = "";

    // Check the winner
    if (playerChoice === computerChoice) {

        result = "It's a Draw! 🤝";

    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {

        result = "You Win! 🎉";
        playerScore++;

    } else {

        result = "Computer Wins! 🤖";
        computerScore++;

    }

    // Update HTML
    document.getElementById("resultText").textContent = result;

    document.getElementById("moves").textContent =
        "Your move: " + playerChoice +
        " | Computer: " + computerChoice;

    document.getElementById("playerScore").textContent = playerScore;

    document.getElementById("computerScore").textContent = computerScore;
}

// Reset function
function resetGame() {

    playerScore = 0;
    computerScore = 0;

    document.getElementById("playerScore").textContent = 0;
    document.getElementById("computerScore").textContent = 0;

    document.getElementById("resultText").textContent = "Let's Play!";

    document.getElementById("moves").textContent =
        "Your move: ? | Computer: ?";
}
