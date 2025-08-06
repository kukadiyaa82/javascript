const array =[];
function numbersorting() {
    let Number = document.getElementById("num").value;
    array.push(Number);
    document.getElementById("res1").innerHTML = "main array :- " + JSON.stringify(Number);
    
     let ascending = array.sort(function(a,b){return a-b})
     document.getElementById("res2").innerHTML = "ascending array :- " + JSON.stringify(ascending);

    let descending = array.sort(function(a,b){return b-a})
    document.getElementById("res3").innerHTML = "descending array :- " + JSON.stringify(descending);

}