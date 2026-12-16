
// variable assignment
const x_class = 'x';
const circle_class = 'circle';
let circleTurn = false;
let circleStarter = false;
const board = document.getElementById('board');

// added cells 
const cellElements = document.querySelectorAll('[data-cell]')

// initialize board and hovering logic
startGame();

// main logic body
function handleClick(e){
      const cell =  e.target;
      const currentClass = circleTurn ? circle_class: x_class;
      placeMark (cell, currentClass);
      swapTurns();
      setBoardHover();
}

// placement logic
function placeMark(cell, currentClass){
      cell.classList.add(currentClass);
}

// swapping turns logic
function swapTurns(){
      circleTurn = !circleTurn;
}

// hovering logic
function setBoardHover(){
      board.classList.remove(x_class);
      board.classList.remove(circle_class);
      if (circleTurn) {
            board.classList.add(circle_class);
      }
      else{
            board.classList.add(x_class)
      }
}

// initializes the board for new match
function startGame(){
      circleTurn = circleStarter;
      cellElements.forEach(cell => {
            cell.classList.remove(x_class);
            cell.classList.remove(circle_class);
            cell.addEventListener('click', handleClick, {once : true})
      })
      setBoardHover();
}

// restart logic
const restartButton = document.getElementById('restartButton');

restartButton.addEventListener('click', () => {
      circleStarter = !circleStarter;
      startGame();
});