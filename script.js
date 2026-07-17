// Get references to our display elements
const currentOperandTextElement = document.getElementById('current-operand');
const previousOperandTextElement = document.getElementById('previous-operand');
const buttons = document.querySelectorAll('.btn');

// State variables to keep track of calculator data
let currentOperand = '0';
let previousOperand = '';
let operation = undefined;
let shouldResetScreen = false;

// Add click event listeners to all buttons
buttons.forEach(button => {
    button.addEventListener('click', () => {
        // Read data attributes we set in HTML
        const action = button.dataset.action;
        const value = button.dataset.value;

        // Route the click to the right function based on the action
        if (!action) {
            appendNumber(value);
        } else if (action === 'operator') {
            chooseOperation(value);
        } else if (action === 'clear') {
            clear();
        } else if (action === 'delete') {
            deleteNumber();
        } else if (action === 'calculate') {
            compute();
        }
        
        // Update the screen after every click
        updateDisplay();
    });
});

// Appends a number to the current screen
function appendNumber(number) {
    // Prevent multiple decimals
    if (number === '.' && currentOperand.includes('.')) return;
    
    // If a calculation just finished, start a new number
    if (shouldResetScreen) {
        currentOperand = number;
        shouldResetScreen = false;
        return;
    }
    
    // If screen is '0', replace it (unless they type a decimal)
    if (currentOperand === '0' && number !== '.') {
        currentOperand = number;
        return;
    }
    
    // Otherwise, add the number to the end
    currentOperand = currentOperand.toString() + number.toString();
}

// Selects an operation (+, -, *, /)
function chooseOperation(op) {
    if (currentOperand === '') return;
    
    // If we already have a previous operation, calculate it first
    if (previousOperand !== '') {
        compute();
    }
    
    // Move current number up to the previous line
    operation = op;
    previousOperand = currentOperand;
    currentOperand = '';
}

// Performs the mathematical calculation
function compute() {
    let computation;
    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);
    
    // If we don't have two valid numbers, do nothing
    if (isNaN(prev) || isNaN(current)) return;
    
    // Do the math based on the selected operation
    switch (operation) {
        case '+':
            computation = prev + current;
            break;
        case '-':
            computation = prev - current;
            break;
        case '*':
            computation = prev * current;
            break;
        case '/':
            if (current === 0) {
                alert("Cannot divide by zero!");
                return;
            }
            computation = prev / current;
            break;
        default:
            return;
    }
    
    // Fix floating point errors (e.g. 0.1 + 0.2) by rounding to 8 decimal places
    currentOperand = Math.round(computation * 100000000) / 100000000;
    
    // Reset state for next calculation
    operation = undefined;
    previousOperand = '';
    shouldResetScreen = true;
}

// Clears everything (AC button)
function clear() {
    currentOperand = '0';
    previousOperand = '';
    operation = undefined;
}

// Deletes the last number typed (DEL button)
function deleteNumber() {
    if (shouldResetScreen) return; // Don't delete from result
    
    // If it's a single digit, or a negative single digit, reset to 0
    if (currentOperand.length === 1 || (currentOperand.length === 2 && currentOperand.startsWith('-'))) {
        currentOperand = '0';
        return;
    }
    
    // Remove the last character
    currentOperand = currentOperand.toString().slice(0, -1);
}

// Updates the HTML text on screen
function updateDisplay() {
    currentOperandTextElement.innerText = currentOperand;
    
    if (operation != null) {
        // Show prettier symbols for multiply and divide
        let displayOp = operation;
        if (operation === '*') displayOp = '×';
        if (operation === '/') displayOp = '÷';
        
        previousOperandTextElement.innerText = `${previousOperand} ${displayOp}`;
    } else {
        previousOperandTextElement.innerText = '';
    }
}
