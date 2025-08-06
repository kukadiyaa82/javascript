const array =[ "apple", "banana","orange", "banana", "apple", "watermelon" ];

function remove (){
     let Number = document.getElementById("num").value;
    array.push()
    document.getElementById("res1").innerHTML = "main array :- " + JSON.stringify(array);

    let uniqueArray = [...new Set(array)];
    document.getElementById("res2").innerHTML = "unique array :- " + JSON.stringify(uniqueArray);

}