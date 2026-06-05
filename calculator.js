// Calculator logic
let currentInput = '0';
let previousInput = '';
let operation = null;
let shouldResetScreen = false;

const display = document.getElementById('display');

function updateDisplay() {
    display.textContent = currentInput;
}

function appendToDisplay(value) {
    if (shouldResetScreen) {
        currentInput = '0';
        shouldResetScreen = false;
    }

    if (currentInput === '0' && value !== '.') {
        currentInput = value;
    } else {
        currentInput += value;
    }
    updateDisplay();
}

function clearDisplay() {
    currentInput = '0';
    previousInput = '';
    operation = null;
    updateDisplay();
}

function deleteLast() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

function calculate() {
    try {
        // Replace × with * for evaluation
        let expression = currentInput.replace(/×/g, '*');
        
        // Evaluate the expression
        let result = eval(expression);
        
        // Format result to avoid long decimals
        if (result % 1 !== 0) {
            result = Math.round(result * 100000000) / 100000000;
        }
        
        currentInput = result.toString();
        shouldResetScreen = true;
        updateDisplay();
    } catch (error) {
        currentInput = 'Error';
        shouldResetScreen = true;
        updateDisplay();
    }
}
