const number=[]

function sumavg(){
    let value = document.getElementById("v1").value 

    number.push(value)
    document.getElementById("result").innerHTML = "main array:-" + JSON.stringify(number)

    let sum=0;
    for(let i=0; i<number.length; i++){
        sum +=   parseInt(number[i])   
    }
    document.getElementById("result1").innerHTML = "sum of all element:-" + JSON.stringify(sum)

    let avg = sum / number.length
    document.getElementById("result2").innerHTML = "avrege:-" + JSON.stringify(avg)

}