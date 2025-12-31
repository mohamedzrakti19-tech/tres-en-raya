const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const modeSelect = document.getElementById("mode");

let board = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;

const wins = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

cells.forEach(cell => cell.addEventListener("click", handleClick));

function handleClick(e) {
    const index = e.target.dataset.index;
    if (!gameActive || board[index] !== "") return;

    makeMove(index, currentPlayer);

    if (checkEnd()) return;

    if (modeSelect.value !== "friend") {
        currentPlayer = "O";
        setTimeout(robotMove, 400);
    } else {
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        statusText.textContent = `Turno de ${currentPlayer}`;
    }
}

function makeMove(index, player) {
    board[index] = player;
    cells[index].textContent = player;
    cells[index].classList.add(player === "X" ? "x" : "o");
}

function robotMove() {
    let move;
    if (modeSelect.value === "easy") move = randomMove();
    if (modeSelect.value === "medium") move = mediumMove();
    if (modeSelect.value === "hard") move = bestMove();

    makeMove(move, "O");
    if (checkEnd()) return;

    currentPlayer = "X";
    statusText.textContent = "Turno de X";
}

function randomMove() {
    const free = board.map((v,i) => v === "" ? i : null).filter(v => v !== null);
    return free[Math.floor(Math.random() * free.length)];
}

function mediumMove() {
    return Math.random() < 0.5 ? bestMove() : randomMove();
}

function bestMove() {
    for (let i = 0; i < 9; i++) {
        if (board[i] === "") {
            board[i] = "O";
            if (checkWinner("O")) { board[i] = ""; return i; }
            board[i] = "";
        }
    }
    for (let i = 0; i < 9; i++) {
        if (board[i] === "") {
            board[i] = "X";
            if (checkWinner("X")) { board[i] = ""; return i; }
            board[i] = "";
        }
    }
    return randomMove();
}

function checkWinner(player) {
    return wins.some(combo => combo.every(i => board[i] === player));
}

function checkEnd() {
    if (checkWinner(currentPlayer)) {
        statusText.textContent = `🎉 Gana ${currentPlayer}`;
        gameActive = false;
        return true;
    }
    if (!board.includes("")) {
        statusText.textContent = "🤝 Empate";
        gameActive = false;
        return true;
    }
    return false;
}

function resetGame() {
    board.fill("");
    gameActive = true;
    currentPlayer = "X";
    statusText.textContent = "Turno de X";
    cells.forEach(c => {
        c.textContent = "";
        c.classList.remove("x","o");
    });
}

statusText.textContent = "Turno de X";
