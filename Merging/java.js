const array= [10,20,30];
const array1= [40,50,60];

function mergearray(){

        let merge = array.concat(array1);
        let shorted = merge.sort(function(a,b){return a-b})
        document.getElementById("res1").innerHTML = "result:-" + shorted;
}
