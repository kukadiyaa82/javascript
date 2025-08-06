const array =[];
function largest(){
let number = document.getElementById("num").value ;
array.push(number)
document.getElementById("res1").innerHTML = "array:- " + JSON.stringify(array)


let acc = array.sort(function(a,b){return a-b})

let small = array[0]
document.getElementById("res2").innerHTML = "Small Number:- " + JSON.stringify(small);

let large = array[array.length - 1]
document.getElementById("res3").innerHTML = "large Number:-" + JSON.stringify(large);

}

