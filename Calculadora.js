const display = document.getElementById('display');
function ShowOnDisplay(input) {
    display.value += input;
}
const calculateButton = document.getElementById('calculate');
function calculate() {
    display.value = eval(display.value);
}
const clearButton = document.getElementById('clear');
function ClearDisplay() {
    display.value = '';
}