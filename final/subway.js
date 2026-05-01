// document.getElementById("count").innerText= 5


// let comes before the name of a variable like in python we use only name of variable to creat it but here use let.
//let count=0

// and to update the variable we dont need to use let again
//count = 3

//but to do mathematic operations we need to do use variable = variable +  any operation
//count = count + 2

//console.log is for printing and debugging like in python we use print("")
//console.log(count)
// let pepsi =0

// function increment(){
// }


let countEl = document.getElementById("count-el")
let saveEl = document.getElementById("save-2")
let count = 0
function increment() {
    count = count + 1
    countEl.innerText = count
    
}

function saveBtn(){
    // 2. Create a variable that contains both the count and the dash separator, i.e. "12 - "
    let prevEntry = 0
    prevEntry = count + " - "
    saveEl.textContent += prevEntry
    countEl.innerText="0"
    count = 0
    // 3. Render the variable in the saveEl using innerText
    
    // NB: Make sure to not delete the existing content of the paragraph
}






// let a = "ahmad"
// let b = "mahmood"
// console.log("wellcome"+ a + b)
// console.log("wellcome" + a + " " + b + "!")
// let c = ("wellcome" + a + " " + b + "!")
// console.log(c)

