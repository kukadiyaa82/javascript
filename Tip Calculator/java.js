function tipcal(){

    let amount = parseInt(document.getElementById("a").value) ;
    let tipp = parseInt(document.getElementById("t").value);
    let tip = (amount * tipp) / 100;
    let gst = (amount * 18) / 100;
    let total= amount + tip + gst;

document.getElementById("amount").innerHTML = "Amount:- " + amount
document.getElementById("tip").innerHTML = "Tip:- " + tip
document.getElementById("gst").innerHTML = "GST:- " + gst
document.getElementById("total").innerHTML = "Total:- " + total 



}