/* Store game information */
let wins = 0;
let losses = 0;
let draws = 0;

let results = [];
let gameStarted = false;
let playerName = "";

/* Function 1: Start Game */
function startGame() {

    playerName = document.getElementById("playerName").value;

    if (playerName.trim() === "") {
        alert("Please enter your name.");
        return;
    }

    gameStarted = true;

    document.getElementById("welcome").innerHTML =
        "Welcome, " + playerName + "!";

    document.getElementById("startTime").innerHTML =
        "Game started on: " + new Date();
}

/* Function 2: Get Computer Choice */
function getComputerChoice() {

    let choices = ["rock", "paper", "scissors"];

    let randomIndex = Math.floor(Math.random() * 3);

    return choices[randomIndex];
}

/* Function 3: Play Round */
function playRound(playerChoice) {

    if (!gameStarted) {
        alert("Click Start Game first.");
        return;
    }

    let computerChoice = getComputerChoice();
    let result;

    /* Decide the winner */
    if (playerChoice === computerChoice) {
        result = "Draw";

    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "scissors" && computerChoice === "paper") ||
        (playerChoice === "paper" && computerChoice === "rock")
    ) {
        result = "Win";

    } else {
        result = "Lose";
    }

    /* Change images */
    document.getElementById("playerImg").src =
    playerChoice + ".png";

	document.getElementById("computerImg").src =
    computerChoice + ".png";

    /* Display result and change colour */
    let resultElement = document.getElementById("result");

    resultElement.innerHTML =
        playerName + ": " + playerChoice +
        " | Computer: " + computerChoice +
        " | You " + result + "!";

    if (result === "Win") {
        resultElement.style.color = "green";
        wins++;

    } else if (result === "Lose") {
        resultElement.style.color = "red";
        losses++;

    } else {
        resultElement.style.color = "grey";
        draws++;
    }

    /* Store result in array */
    results.push(result);

    /* Update scoreboard */
    document.getElementById("wins").innerHTML = wins;
    document.getElementById("losses").innerHTML = losses;
    document.getElementById("draws").innerHTML = draws;

    /* Add round to history table */
    let round = results.length;

    document.getElementById("history").innerHTML +=
        "<tr>" +
        "<td>" + round + "</td>" +
        "<td>" + playerChoice + "</td>" +
        "<td>" + computerChoice + "</td>" +
        "<td>" + result + "</td>" +
        "</tr>";
}

/* Function 4: Show Summary */
function showSummary() {

    let totalRounds = results.length;
    let totalWins = 0;

    /* Count wins using for loop */
    for (let i = 0; i < results.length; i++) {

        if (results[i] === "Win") {
            totalWins++;
        }
    }

    let percentage = 0;

    if (totalRounds > 0) {
        percentage = Math.round(
            (totalWins / totalRounds) * 100
        );
    }

    document.getElementById("summary").innerHTML =
        "You played " + totalRounds +
        " rounds and won " + percentage + "%";
}

/* Function 5: Reset Game */
function resetGame() {

    wins = 0;
    losses = 0;
    draws = 0;

    results = [];
    gameStarted = false;
    playerName = "";

    /* Reset scoreboard */
    document.getElementById("wins").innerHTML = 0;
    document.getElementById("losses").innerHTML = 0;
    document.getElementById("draws").innerHTML = 0;

    /* Clear history but keep header */
    document.getElementById("history").innerHTML =
        "<tr>" +
        "<th>Round</th>" +
        "<th>You</th>" +
        "<th>Computer</th>" +
        "<th>Result</th>" +
        "</tr>";

    /* Clear messages */
    document.getElementById("result").innerHTML = "";
    document.getElementById("summary").innerHTML = "";
    document.getElementById("welcome").innerHTML = "";
    document.getElementById("startTime").innerHTML = "";

    /* Clear name and reset images */
    document.getElementById("playerName").value = "";

    document.getElementById("playerImg").src = "rock.png";
    document.getElementById("computerImg").src = "rock.png";
}
