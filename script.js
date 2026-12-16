
// variable assignment
const x_class = 'x';
const circle_class = 'circle';
let circleTurn;
const board = document.getElementById('board');

// added cells 
const cellElements = document.querySelectorAll('[data-cell]')

// looping thru cells
cellElements.forEach(cell => {
      cell.addEventListener('click', handleClick, {once: true})
})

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