const array = [10,20,30];
const array1  = [40,50,60];

function mergearray(){

        let merge = array.concat(array1)
        console.log(merge)

        let sorted = merge.sort(function(array,array1){return array-array1})
        document.getElementById("res1").innerHTML = "result:-" + sorted;

         let sorted1= merge.sort(function(array,array1 ){return array1-array})
         document.getElementById("res2").innerHTML = "result:-" + sorted1;
}
