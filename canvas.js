const canvas = document.getElementById("drawingCanvas")
const ctx = canvas.getContext("2d") //gives 2d drawing methods
const colorBtn = document.getElementsByClassName("color-circle")
const eraserBtn = document.querySelector(".eraser-btn")
const resetBtn =document.querySelector(".reset-btn")
ctx.strokeStyle = "blue"
// ctx.lineWidth = 5;
ctx.lineCap = "round"
let isDrawing = false;  //tracks the mouse 
canvas.addEventListener("mousedown", e =>{
  isDrawing = true;
  ctx.beginPath(); //start a new path
  ctx.moveTo(e.offsetX, e.offsetY); //ready to draw
  console.log("mouse down");
  // console.log(e.offsetX, e.offsetY, e.target); //tracking mouse offsets.... coordinates
})

canvas.addEventListener("mousemove", e=>{
  if(isDrawing){
    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.stroke();
    console.log("mouse move")
  }
})

canvas.addEventListener("mouseup", e=>{
  isDrawing = false;
  ctx.closePath();
  console.log("mouseup")
})
//change color of the stroke

for(let btn of colorBtn){
  btn.addEventListener("click", e =>{
    console.log(e)
    let color = getComputedStyle(btn).backgroundColor;
    ctx.strokeStyle = color;
    canvas.classList.remove("eraser-mode")
  })
} 

eraserBtn.addEventListener("click", e =>{
  ctx.strokeStyle = 'white'
  ctx.lineWidth = 5;
  canvas.classList.add("eraser-mode")
})

resetBtn.addEventListener("click", e =>{
  ctx.clearRect(0,0,canvas.width, canvas.height) // x,y, widht, height
})