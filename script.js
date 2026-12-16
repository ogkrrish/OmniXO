
// variable assignment
const x_class = 'x';
const circle_class = 'circle';
let circleTurn;


// added cells 
const cellElements = document.querySelectorAll('[data-cell]')

// looping thru cells
cellElements.forEach(cell => {
      cell.addEventListener('click', handleClick, {once: true})
})

// main logic
function handleClick(e){
      const cell =  e.target;
      const currentCell = circleTurn ? circle_class : x_class;
}
