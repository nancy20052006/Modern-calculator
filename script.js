const currentDisplay = document.getElementById("current");
const previousDisplay = document.getElementById("previous");

let currentInput = "";
let previousInput = "";
let operator = null;
let shouldResetDisplay = false;

// Update display
function updateDisplay() {
    currentDisplay.textContent = currentInput || "0";
    previousDisplay.textContent =
        previousInput && operator
            ? `${previousInput} ${getOperatorSymbol(operator)}`
            : "";
}

// Convert operator to display symbol
function getOperatorSymbol(op) {
    if (op === "*") return "×";
    if (op === "/") return "÷";
    if (op === "-") return "−";
    return op;
}

// Add number or decimal
function inputValue(value) {

    if (shouldResetDisplay) {
        currentInput = "";
        shouldResetDisplay = false;
    }

    // Prevent multiple decimal points
    if (value === "." && currentInput.includes(".")) {
        return;
    }

    currentInput += value;
    updateDisplay();
}

// Select operator
function chooseOperator(op) {

    if (currentInput === "" && previousInput === "") {
        return;
    }

    if (previousInput !== "" && operator !== null && currentInput !== "") {
        calculate();
    }

    if (currentInput !== "") {
        previousInput = currentInput;
    }

    operator = op;
    currentInput = "";
    updateDisplay();
}

// Calculate result
function calculate() {

    if (previousInput === "" || currentInput === "" || operator === null) {
        return;
    }

    const firstNumber = parseFloat(previousInput);
    const secondNumber = parseFloat(currentInput);

    let result;

    switch (operator) {
        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "*":
            result = firstNumber * secondNumber;
            break;

        case "/":
            if (secondNumber === 0) {
                currentInput = "Error";
                previousInput = "";
                operator = null;
                updateDisplay();
                return;
            }

            result = firstNumber / secondNumber;
            break;

        case "%":
            result = firstNumber % secondNumber;
            break;
    }

    currentInput = Number(result.toFixed(10)).toString();

    previousInput = "";
    operator = null;
    shouldResetDisplay = true;

    updateDisplay();
}

// Clear calculator
function clearCalculator() {
    currentInput = "";
    previousInput = "";
    operator = null;
    shouldResetDisplay = false;

    updateDisplay();
}

// Delete last character
function deleteLast() {

    if (shouldResetDisplay) {
        return;
    }

    currentInput = currentInput.slice(0, -1);

    updateDisplay();
}

// Button click handling
document.querySelectorAll("button").forEach(button => {

    button.addEventListener("click", () => {

        const value = button.dataset.value;
        const action = button.dataset.action;

        if (value !== undefined) {

            if (["+", "-", "*", "/", "%"].includes(value)) {
                chooseOperator(value);
            } else {
                inputValue(value);
            }

        } else if (action === "clear") {
            clearCalculator();

        } else if (action === "delete") {
            deleteLast();

        } else if (action === "calculate") {
            calculate();
        }
    });
});

// Keyboard support
document.addEventListener("keydown", (event) => {

    const key = event.key;

    // Numbers and decimal
    if (
        (key >= "0" && key <= "9") ||
        key === "."
    ) {
        inputValue(key);
    }

    // Operators
    if (
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "%"
    ) {
        chooseOperator(key);
    }

    // Enter or =
    if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    }

    // Backspace
    if (key === "Backspace") {
        deleteLast();
    }

    // Escape
    if (key === "Escape") {
        clearCalculator();
    }

    updateDisplay();
});

// Initial display
updateDisplay();