const array = [];

function sumes(){
    let num = document.getElementById("num").value 
    array.push(num);
    sum = 0;

    for(let i = 0; i < array.length; i++){
        sum += parseInt(array[i]);
        document.getElementById("res1").innerHTML = "sum:-" + sum

         let average = sum / array.length;
        document.getElementById("res2").innerHTML = "average:-" + average
    }

       
}