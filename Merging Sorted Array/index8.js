const a =[1,2,3,4,5,15,90]
const b =[4,5,6,7,8,10,100]

function merg(){
    let merg = a.concat(b)

    let ascending = merg.sort(function(a,b){return a-b});
    document.getElementById("result").innerHTML = "ascending:-" + JSON.stringify(ascending)
}

