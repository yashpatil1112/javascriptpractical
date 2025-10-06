function prime(){

    let num = document.getElementById("v1").value 
    let flag = true;


    for(let i=2 ; i<num ; i++){
        if(num %i == 0){
            flag = false;
        }
    }
    
    if(flag == true){
        document.getElementById("r").innerHTML = "it is prime number"
    }else{
        document.getElementById("r").innerHTML = "it is not prime number"
    }

}