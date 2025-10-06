const number = []
function mapeed(){
    let num = document.getElementById("v1").value 
    
    number.push(num);
    document.getElementById("result").innerHTML = "main array:-" + JSON.stringify(number);

    let double = number.map((x) => x * 2 );
    document.getElementById("result1").innerHTML = "double value:-" + JSON.stringify(double);


}


