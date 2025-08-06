function primecheck(){
    let r = document.getElementById("num").value
    let flag=true
    for(let i=2; i<r; i++){
        if(r % i==0){
            flag = false
        }
    }
    if(flag == true){

        document.getElementById("res").innerHTML = "this is a prime number"
    }

    else{

        document.getElementById("res").innerHTML = "this is a not prime number"
    }
}