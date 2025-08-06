function fibonacci (){
    let num = document.getElementById("num").value

    let a= 0;
    let b= 1;
    let result;
    for (let i = 0; i <= num; i++) {
    result = a + b;
    a = b;
    b = result;
    }
    document.getElementById("res").innerHTML = result;    

}       