// added cells 
const cellElements = document.querySelectorAll('[data-cell]')

// looping thru cells
cellElements.forEach(cell => {
      cell.addEventListener('click', handleClick, {once: true})
})

function handleClick(e){
      console.log("clicked");
}
