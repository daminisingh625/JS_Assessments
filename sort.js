let arr = [2,5,4,3,2,44,51,4]

for(let i = 0; i < arr.length; i++){
  for(let j = 0; j < arr.length - 1 ; j++){
    if(arr[j+1] > arr[j]){
      [arr[j+1],arr[j]] = [arr[j], arr[j+1]];
    }
  }
}

for(let i = 0; i < arr.length; i++){
  console.log(arr[i])
}