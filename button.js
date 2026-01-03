let btn = document.querySelector("button");
let body = document.querySelector("body");
btn.addEventListener("click", () => {
  let num = Math.floor(Math.random() * 10);
  console.log(num);
  body.style.backgroundColor = "black";
  
  if (num == 0) {
    btn.style.background = "linear-gradient(to right, #ff9a9e, #fad0c4)";
  } else if (num == 1) {
    btn.style.background = "linear-gradient(to right, #a1c4fd, #c2e9fb)";
  } else if (num == 2) {
    btn.style.background = "linear-gradient(to right, #fbc2eb, #a6c1ee)";
  } else if (num == 3) {
    btn.style.background = "linear-gradient(to right, #f6d365, #fda085)";
  } else if (num == 4) {
    btn.style.background = "linear-gradient(to right, #84fab0, #8fd3f4)";
  } else if (num == 5) {
    btn.style.background = "linear-gradient(to right, #fccb90, #d57eeb)";
  } else if (num == 6) {
    btn.style.background = "linear-gradient(to right, #a18cd1, #fbc2eb)";
  } else if (num == 7) {
    btn.style.background = "linear-gradient(to right, #ffecd2, #fcb69f)";
  } else if (num == 8) {
    btn.style.background = "linear-gradient(to right, #c2e9fb, #a1c4fd)";
  } else {
    btn.style.background = "linear-gradient(to right, #fddb92, #d1fdff)";
  }
});