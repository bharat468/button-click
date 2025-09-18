let button = document.querySelector(".button")
let para = document.querySelector(".para")
count = 0
button.addEventListener("click", () =>{
para.style.display = "block"
count++ 
    para.textContent = "you are click me " + count +  " time ";
})
    