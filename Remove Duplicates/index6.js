const array = ["banana" , "apple" , "watermelon" , "orange" , "apple"]
function removed(){
   let remov = [...new Set(array)]
   document.getElementById("result").innerHTML = "main array:-" + JSON.stringify(remov);
}