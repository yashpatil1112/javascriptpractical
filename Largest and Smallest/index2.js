const number = [];
function lasa(){
    let value = document.getElementById("v1").value

    number.push(value)
    document.getElementById("result").innerHTML = "main array:-" + JSON.stringify(number);

    let ascending = number.sort(function(a,b){return a-b})
    document.getElementById("result1").innerHTML = "ascending:-" + JSON.stringify(ascending);

    let small = ascending[0]
    document.getElementById("result2").innerHTML = "small number:-" + JSON.stringify(small);

    let large = ascending[ascending.length-1]
    document.getElementById("result3").innerHTML = "large number:-" + JSON.stringify(large);


}

