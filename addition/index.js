function addition(){
    let a = parseInt(document.getElementById("v1").value);
    let b = parseInt(document.getElementById("v2").value);
    let c = parseInt(document.getElementById("v3").value);

    let total = a + b + c ;

    document.getElementById("result").innerHTML = total
    
}

function subtraction(){
    let a = parseInt( document.getElementById("v1").value);
    let b = parseInt( document.getElementById("v2").value);
    let c = parseInt(document.getElementById("v3").value);

    let total = a - b - c;

    document.getElementById("result").innerHTML = total
}

function multiplication(){
    let a = parseInt( document.getElementById("v1").value);
    let b = parseInt( document.getElementById("v2").value);
    let c = parseInt(document.getElementById("v3").value);

    let total = a * b * c;

    document.getElementById("result").innerHTML = total
}

function divison(){
    let a = parseInt(document.getElementById("v1").value);
    let b = parseInt(document.getElementById("v2").value);
    let c = parseInt(document.getElementById("v3").value);

    let total = a / b / c;


    document.getElementById("result").innerHTML = total
}