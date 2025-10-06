const a = [1,2,3,4,5]
const b =[5,6,7,2,9]

function Intersection(){
    let Intersection = a.filter((x) => b.includes(x))
    document.getElementById("result").innerHTML = "main array:-" + JSON.stringify(Intersection);
}