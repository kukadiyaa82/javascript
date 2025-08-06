const array = [1,2,3,4,5,6,7,8,]
const array1 = [3,4,5,6,7,8,9,10]

function inter(){

    let intersection = array.filter(value => array1.includes(value))
    console.log(intersection)

    document.getElementById("res1").innerHTML = "result:- " + intersection
}