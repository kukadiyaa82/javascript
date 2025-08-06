function budgettracker(){
    let name = document.getElementById("name").value
    let amount = document.getElementById("amount").value

    let type;

    if(amount<0){

        type = "expense"
    }
    else{
        type = "income"
    }
    let transaction = JSON.parse(sessionStorage.getItem("items"));

    if(transaction == null){
        transaction = [];
    }

    transaction.push({
        name : name,
        amount : amount,
        type : type
    });

    sessionStorage.setItem("items", JSON.stringify(transaction));

     let sum = 0;
     let income = 0;
     let expense = 0;

     transaction.forEach(x => {
        sum += parseInt(x.amount)

        if(x.type == "income"){
            income += parseInt(x.amount)
        }
        else{
            expense += parseInt(x.amount)
        }
     });


     document.getElementById("total").innerHTML = sum
     document.getElementById("inc").innerHTML = amount
     document.getElementById("ex").innerHTML = expense

     let list = document.getElementById("list");
     let li = document.createElement("li");
     let text = document.createTextNode(name + " " + amount)

     li.appendChild(text)
     list.append(li)


}