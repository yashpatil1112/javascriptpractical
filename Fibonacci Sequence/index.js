function fibonacci(){
    let num = document.getElementById("v1").value 
    let a = 0 ;
    let b = 1 ; 
    let c ;

    for(let i=2 ; i<num ; i++){
        c = a + b;
        a = b;
        b = c;
    }
    document.getElementById("f").innerHTML = c
    console.log(c)

}