// let num = 5;
// for(let i = 0; i < num; i++){
//   if(i%2 == 0) console.log(i);
// }

// let arr = [1,2,3,4,5,6,7,8,9,10];
// try{
// num = num/0;
// }catch(e){
//   console.log("error", e)
// }

let name = 10; 
try{
  if (name == 10){
    throw new Error("the value is 10")
  }
}catch(e){
  console.log("error", e)
}finally{
  console.log("finished")
}

