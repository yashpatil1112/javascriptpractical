function plaindrom(){
    let num = document.getElementById("v1").value 
    let reverse = num.split("").reverse().join("") 
    
    
    if(num == reverse){
        document.getElementById("p").innerHTML = "it is plaindrom" 
    }else{
        document.getElementById("p").innerHTML = "it is not plaindrom"
    }
    
    
}