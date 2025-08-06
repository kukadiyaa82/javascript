function inrtousd() {
    inr = document.getElementById("inr").value;
    usd = inr / 83;
    document.getElementById("usd").value = usd;
}
function usdtoinr() {
    usd = document.getElementById("usd").value;
    inr = usd * 83;
    document.getElementById("inr").value = inr;
}