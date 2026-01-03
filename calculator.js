let buttonContainer = document.querySelector('.buttons')
let displayScr = document.getElementById('display')
let expr = '';
let result = null;


buttonContainer.addEventListener('click', (e) =>{
  btn = e.target;
  if(!btn.matches('button')) return;
  if(btn.id === 'equals'){
    result = eval(expr);
    if(result){
    displayScr.value = result;
    expr = result;
    }
  }
  if(btn.id === 'clear'){
    displayScr.value = '';
    expr = '';
  }
  const val = btn.dataset.value;
  if (val !== undefined) {
    expr += val;
    displayScr.value = expr;
  }


})


function lol(name, age){
  console.log("I do nothing")
  console.log(this.name)
}
lol("Damini", 21);