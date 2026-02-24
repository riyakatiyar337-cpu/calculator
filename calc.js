// const num=document.querySelector(".container");


// num.addEventListener("click",(e)=>{
//     if(e.target.classList.contains("button")){
//          const value=

//     }
// })

let display = document.getElementById('display');

function appendValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = '';
}

function backspace() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let expression = display.value.replace(/%/g, '/100');
        display.value = eval(expression);
    } catch (e) {
        display.value = 'Error';
    }
}