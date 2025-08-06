function celsius(){
   cel = parseFloat(document.getElementById("cel").value)
   fah= cel *33.8
   document.getElementById("fah").value = fah;
}
function fahrenheit(){
   fah = parseFloat(document.getElementById("fah").value)
   cel = fah / 33.8
   document.getElementById("cel").value = cel;
}



