let rock = document.getElementById("rock");
let paper = document.getElementById("paper");
let scissors = document.getElementById("scissors");
let resetBtn = document.getElementById("reset");

let userScore = 0;
let computerScore = 0;

let userScoreSpan = document.getElementById("userScore");
let computerScoreSpan = document.getElementById("computerScore");
let resultDiv = document.getElementById("result");

const choices = {
    rock: "✊",
    paper: "✋",
    scissors: "✌"
};

rock.addEventListener("click", () => playGame("rock"));
paper.addEventListener("click", () => playGame("paper"));
scissors.addEventListener("click", () => playGame("scissors"));

function playGame(userChoice){
    const computerChoice = getComputerChoice();
    const winner = getWinner(userChoice, computerChoice);

    resultDiv.innerHTML = `
        You ${choices[userChoice]} vs Computer ${choices[computerChoice]} <br>
        <strong>${winner}</strong>
    `;

    userScoreSpan.textContent = userScore;
    computerScoreSpan.textContent = computerScore;
}

function getComputerChoice(){
    const arr = ["rock","paper","scissors"];
    return arr[Math.floor(Math.random() * 3)];
}

function getWinner(user, computer){
    if(user === computer){
        return "Draw 😐";
    }

    if(
        (user === "rock" && computer === "scissors") ||
        (user === "paper" && computer === "rock") ||
        (user === "scissors" && computer === "paper")
    ){
        userScore++;
        return "You Win 🎉";
    } else {
        computerScore++;
        return "Computer Wins 😈";
    }
}

resetBtn.addEventListener("click", () => {
    userScore = 0;
    computerScore = 0;
    userScoreSpan.textContent = 0;
    computerScoreSpan.textContent = 0;
    resultDiv.textContent = "Game reset! Play again 🙂";
});
