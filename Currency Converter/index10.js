function indtous(){
    let ind = document.getElementById("ind").value 
    let us = ind * 83
    document.getElementById("us").value = us
}

function ustoind(){
    let us = document.getElementById("us").value 
    let ind = us / 83
    document.getElementById("ind").value = ind
}
