const display = document.getElementById("display");
const historyList = document.getElementById("history");

function appendValue(value){
display.value += value;
}

function clearDisplay(){
display.value = "";
}

function deleteLast(){
display.value =
display.value.slice(0,-1);
}

function calculate(){

let expression = display.value;

try{

let result = eval(expression);

display.value = result;

let item =
document.createElement("li");

item.textContent =
expression + " = " + result;

historyList.appendChild(item);

}
catch{

display.value = "Error";

}

}

function squareRoot(){

display.value =
Math.sqrt(display.value);

}

function sinValue(){

display.value =
Math.sin(display.value);

}

function cosValue(){

display.value =
Math.cos(display.value);

}

function tanValue(){

display.value =
Math.tan(display.value);

}

function toggleTheme(){

document.body.classList.toggle("dark");

}

document.addEventListener("keydown",function(event){

const key = event.key;

if(
(key >= "0" && key <= "9") ||
key === "+" ||
key === "-" ||
key === "*" ||
key === "/" ||
key === "."
){
appendValue(key);
}

if(key === "Enter"){
calculate();
}

if(key === "Backspace"){
deleteLast();
}

if(key === "Escape"){
clearDisplay();
}

});