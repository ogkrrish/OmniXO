// variable assignment
const x_class = "x";
const circle_class = "circle";
let circleTurn = false;
let circleStarter = false;
const board = document.getElementById("board");
const grid = document.querySelector(".grid");
const restartButton = document.getElementById("restartButton");
const winningMessageTextElement = document.querySelector("[data-winning-message-text]");
const winningMessageElement = document.getElementById("winning-message");
const winningStrikeThru = document.getElementById("winning-strikeThru");
const turnIndicator = document.getElementById("turnTeller");
const xPlaceSound = new Audio("sounds/clickX.mp3");
const oPlaceSound = new Audio("sounds/clickO.mp3");
const illegalSound = new Audio("sounds/illegal.mp3");
const winSound = new Audio("sounds/win.mp3");
const loseSound = new Audio("sounds/lose.mp3"); // for future
const drawSound = new Audio("sounds/draw.mp3");
const restartSound = new Audio("sounds/restart.mp3");
const winningLineStyles = [
	{ top: "16.67%", left: "0%", width: "100%", angle: "0deg" }, // top row
	{ top: "50%", left: "0%", width: "100%", angle: "0deg" }, // middle row
	{ top: "83.33%", left: "0%", width: "100%", angle: "0deg" }, // bottom row
	{ top: "0%", left: "16.67%", width: "100%", angle: "90deg" }, // left column
	{ top: "0%", left: "50%", width: "100%", angle: "90deg" }, // middle column
	{ top: "0%", left: "83.33%", width: "100%", angle: "90deg" }, // right column
	{ top: "0%", left: "0%", width: "141.4%", angle: "45deg" }, // left diagonal
	{ top: "0%", left: "100%", width: "141.4%", angle: "135deg" }, // right diagonal
];
const winningCombinations = [
	[0, 1, 2],
	[3, 4, 5],
	[6, 7, 8],
	[0, 3, 6],
	[1, 4, 7],
	[2, 5, 8],
	[0, 4, 8],
	[2, 4, 6],
];
let gameOver = false;

// fetched cells
const cellElements = document.querySelectorAll("[data-cell]");

// fetch toggles from user or from local storage
let soundON = localStorage.getItem("soundOn") !== "false";
let darkMode = localStorage.getItem("darkMode") === "true";
const soundToggle = document.getElementById("soundToggle");
const themeToggle = document.getElementById("themeToggle");

// uses local storage to fetch recent settings
if (darkMode) {
	document.body.classList.add("dark-mode");
	themeToggle.textContent = "☀️";
} else {
	themeToggle.textContent = "🌙";
}
if (soundON) {
	soundToggle.textContent = "🔊";
} else {
	soundToggle.textContent = "🔇";
}

// initialize board and hovering logic and tell player's turn
startGame();
tellTurn();

// main logic body
function handleClick(e) {
	if (gameOver) {
		return;
	}
	const cell = e.target;
	if (cell.classList.contains(x_class) || cell.classList.contains(circle_class)) {
		playSound(illegalSound);
		return;
	}
	const currentClass = circleTurn ? circle_class : x_class;

	placeMark(cell, currentClass);

	const winningCombination = checkWin(currentClass);
	if (winningCombination) {
		winningCombination.forEach((index) => {
			cellElements[index].classList.add("winning");
		});
		drawWinningLine(winningCombinations.indexOf(winningCombination));
		endGame(false);
	} else if (isDraw()) {
		endGame(true);
	} else {
		swapTurns();
		setBoardHover();
	}
}

// play required sound effects
function playSound(sound) {
	if (!soundON) {
		return;
	}

	if (sound == restartSound) {
		sound.currentTime = 0.07;
	} else {
		sound.currentTime = 0;
	}

	sound.play();
}

// placement logic
function placeMark(cell, currentClass) {
	cell.classList.add(currentClass);

	if (currentClass === x_class) {
		playSound(xPlaceSound);
	} else {
		playSound(oPlaceSound);
	}
}

// swapping turns logic
function swapTurns() {
	circleTurn = !circleTurn;
	tellTurn();
}

// turn indicator
function tellTurn() {
	if (circleTurn) {
		turnIndicator.textContent = "O's Turn";
	} else {
		turnIndicator.textContent = "X's Turn";
	}
}

// hovering logic
function setBoardHover() {
	board.classList.remove(x_class);
	board.classList.remove(circle_class);
	if (circleTurn) {
		board.classList.add(circle_class);
	} else {
		board.classList.add(x_class);
	}
}

// initializes the board for new match
function startGame() {
	gameOver = false;
	winningMessageElement.classList.remove("show");
	winningStrikeThru.classList.remove("show");
	circleTurn = circleStarter;
	tellTurn();
	grid.classList.add("glow-fade");
	setTimeout(() => {
		grid.classList.remove("win-glow");
		grid.classList.remove("draw-glow");
		grid.classList.remove("lose-glow"); // for future
		grid.classList.remove("glow-fade");
	}, 2000);
	cellElements.forEach((cell) => {
		cell.classList.remove(x_class);
		cell.classList.remove(circle_class);
		cell.classList.remove("winning");
		cell.removeEventListener("click", handleClick);
		cell.addEventListener("click", handleClick);
	});
	setBoardHover();
}

// restart logic
restartButton.addEventListener("click", () => {
	playSound(restartSound);
	circleStarter = !circleStarter;
	startGame();
});

// winning combination
function checkWin(currentClass) {
	return winningCombinations.find((combination) => {
		return combination.every((index) => {
			return cellElements[index].classList.contains(currentClass);
		});
	});
}

// draw (tie) logic
function isDraw() {
	return [...cellElements].every((cell) => {
		return cell.classList.contains(x_class) || cell.classList.contains(circle_class);
	});
}

// animates the strikeThru
function drawWinningLine(index) {
	const style = winningLineStyles[index];
	winningStrikeThru.style.top = style.top;
	winningStrikeThru.style.left = style.left;
	winningStrikeThru.style.width = style.width;

	winningStrikeThru.style.setProperty("--angle", style.angle);
	winningStrikeThru.classList.add("show");
}

// termination of game
function endGame(draw) {
	if (draw) {
		winningMessageTextElement.innerHTML = "<strong>Draw!</strong>";
		grid.classList.add("draw-glow");
		setTimeout(() => {
			playSound(drawSound);
		}, 100);
	} else {
		winningMessageTextElement.innerHTML = `<strong>${circleTurn ? "O's" : "X's"}</strong> Wins!`;
		grid.classList.add("win-glow");
		setTimeout(() => {
			playSound(winSound);
		}, 100);
	}
	setTimeout(() => {
		winningMessageElement.classList.add("show");
	}, 2000);
	gameOver = true;
	board.classList.remove(x_class);
	board.classList.remove(circle_class);
}

// sound toggle
soundToggle.addEventListener("click", (event) => {
	event.stopPropagation();
	soundON = !soundON;
	localStorage.setItem("soundON", soundON);
	if (soundON) {
		soundToggle.textContent = "🔊";
	} else {
		soundToggle.textContent = "🔇";
	}
});

// theme toggle
themeToggle.addEventListener("click", (event) => {
	event.stopPropagation();
	document.body.classList.toggle("dark-mode");
	localStorage.setItem("darkMode", darkMode);

	if (document.body.classList.contains("dark-mode")) {
		themeToggle.textContent = "☀️";
	} else {
		themeToggle.textContent = "🌙";
	}
});

// test (uncomment this and change accordingly)
//  sound volume
// xPlaceSound.volume = 1;
// oPlaceSound.volume = 1;
// winSound.volume = 2;
// drawSound.volume = 0.6;
// restartSound.volume = 0.5;
