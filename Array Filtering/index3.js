const number=[]
function odev(){
    let num = document.getElementById("v1").value ;
    number.push(num)
    document.getElementById("result3").innerHTML = "main array:-" + JSON.stringify(number);

    let even = number.filter((x) => x % 2 == 0)
    document.getElementById("result").innerHTML = "even:-" + JSON.stringify(even);

    let odd = number.filter((x) => x % 2 !== 0)
    document.getElementById("result1").innerHTML = "odd:-" + JSON.stringify(odd);
}