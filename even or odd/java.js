const array = [];
function oddeven(){
    let num = document.getElementById("num").value
    array.push(num)
    document.getElementById("res1").innerHTML = "array:- " + JSON.stringify(array);

    let even =array.filter(n => n % 2 == 0);
    let odd = array.filter(n => n % 2 !== 0);
   
    document.getElementById("res2").innerHTML = "even number:- " + JSON.stringify(even);
    document.getElementById("res3").innerHTML = "odd number:- " + JSON.stringify(odd);
}