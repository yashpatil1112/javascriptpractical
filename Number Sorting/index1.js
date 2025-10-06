const number=[]
function shorting(){
    let value = document.getElementById("v1").value

    number.push(value);
    document.getElementById("result").innerHTML = "main Array:- " + JSON.stringify(number);
    
    let ascending = number.sort(function(a,b){return a-b})
    document.getElementById("result1").innerHTML ="ascending:-" + JSON.stringify(ascending);

    let descending = number.sort(function(a,b) {return b-a})

    document.getElementById("result2").innerHTML = "descending:-" + JSON.stringify(descending);
}
