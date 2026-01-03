console.log("done!!! yay")
let form = document.querySelector("form")

form.addEventListener("submit", e =>{
  e.preventDefault(); //stops page from reloading
  console.log("form submitted successfully")
})