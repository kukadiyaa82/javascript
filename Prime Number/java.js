function palindrome(){
    let name = document.getElementById("name").value
    let reverse = name.split("").reverse().join("")

    if(name == reverse){
        document.getElementById("res").innerHTML = "It is a palindrome"
    }
    else{
        document.getElementById("res").innerHTML = "It is not a palindrome"
    }
    
}