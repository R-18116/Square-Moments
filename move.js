
const boxes = document.querySelectorAll(".box");


function moveBoxes() {
  boxes.forEach((box, index) => {
    switch(index) {
      case 0: 
        box.style.transform = "translateX(150px)";
        break;
      case 1: 
        box.style.transform = "translateY(-150px)";
        break;
      case 2:
        box.style.transform = "translateX(150px)";
        break;
      case 3: 
        box.style.transform = "translateY(-150px)";
        break;
    }
  });
}

let moved = false;

boxes.forEach(box => {
  box.addEventListener("click", () => {
    if(!moved) {
      moveBoxes();
      moved = true;
    } else {
      boxes.forEach(box => box.style.transform = "translate(0,0)");
      moved = false;
    }
  });
});
