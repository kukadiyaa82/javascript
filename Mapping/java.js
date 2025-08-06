const salaries = [];
function mapping (){
let num = document.getElementById("num") .value;
salaries.push(num);
    document.getElementById("res1").innerHTML = "main array:-" + JSON.stringify(salaries);
     let newon = salaries .map((nextValue) => nextValue * 2);

    document.getElementById("res2").innerHTML = "multi array:-" + JSON.stringify(newon);
}
