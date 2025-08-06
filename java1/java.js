function addition(){
    let a =  parseInt(document.getElementById("r1").value);
    let b =  parseInt(document.getElementById("r2").value);
    console.log(addition); 
    let result = a + b;
     document.getElementById("res").innerText = "Result:- " + result;
}
function multiplication(){
    let a = parseInt(document.getElementById("r1").value);
    let b = parseInt(document.getElementById("r2").value);
    let result=a*b;
    console.log(multiplication)
    document.getElementById("res").innerHTML = "Result:-" + result
}
function substraction(){
    let a = parseInt(document.getElementById("r1").value);
    let b = parseInt(document.getElementById("r2").value);
    let result=a-b;
    console.log(substraction)
    document.getElementById("res").innerHTML = "Result:-" + result
}
function division(){
    let a = parseInt(document.getElementById("r1").value);
    let b = parseInt(document.getElementById("r2").value);
    let result=a/b;
    console.log(division)
    document.getElementById("res").innerHTML = "Result:-" + result
}