function display(val){
    document.getElementById("c1").value += val
}
function clearScreen(){
      document.getElementById("c1").value = "";
}
function solve(){
    let x = document.getElementById("c1").value
    let y = eval(x)

    document.getElementById("c1").value = y
}
function percent(){
    let x = document.getElementById("c1").value
    let y = eval(x)

    let z = y/100;

    document.getElementById("c1").value = z
}
function backspace(){
    let x = document.getElementById("c1").value
    let y = x.slice(0, -1)  
    
    document.getElementById("c1").value = y
}