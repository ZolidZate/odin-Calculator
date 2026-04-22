const displayElement = document.getElementById("display");
const digitButtons = document.querySelectorAll(".digit");
const clearAllButton = document.querySelector("#ce");
const operatorButtons = document.querySelectorAll(".operator");
const equalsButton = document.getElementById("equals");
const decimalButton = document.getElementById("decimal");
const backspaceButton = document.getElementById("c");
const signButton = document.getElementById("negative-positive");

let currentNumber = "";
let value1 = "";
let value2 = "";
let awaitingSecondValue = false;
let operatorChoice = null;
let isResultDisplayed = false;

function operate (operator, num1, num2){
    num1 = parseFloat(num1);
    num2 = parseFloat(num2);
    let result;

    switch (operator) {
        case "+": result = num1 + num2; break;
        case "-": result = num1 - num2; break;
        case "*": result = num1 * num2; break;
        case "/": 
            if(num2 === 0) return "I'm sorry Dave, I'm affraid I cannot do that.";
            result = num1 / num2;
            break;
        default: return null;
    }

    return Number(Math.round(result + 'e8') + 'e-8');
}

function clearDisplay() {
    currentNumber = "";
    value1 = "";
    awaitingSecondValue = false;
    operatorChoice = null;
    isResultDisplayed = false;
    displayElement.textContent = "0";
}

function getNumber(number) {
    if (isResultDisplayed) {
        displayElement.textContent = number;
        isResultDisplayed = false;
        return;
    }

    if (awaitingSecondValue) {
        displayElement.textContent = number;
        awaitingSecondValue = false;
    }
    else {
        displayElement.textContent = displayElement.textContent === "0" ? number : displayElement.textContent + number;
    }
}

function handleOperator(nextOperator) {
    const currentValue = displayElement.textContent;

    if (operatorChoice && awaitingSecondValue) {
        operatorChoice = nextOperator;
        return;
    }

    if (value1 === "") {
        value1 = currentValue;
    }
    else if (operatorChoice) {
        const result = operate(operatorChoice, value1, currentValue);
        displayElement.textContent = result;
        value1 = result;
    }

    operatorChoice = nextOperator;
    awaitingSecondValue = true;
    isResultDisplayed = false;
}

function calculate () {
    if (operatorChoice === null || awaitingSecondValue) return;

    const value2 = displayElement.textContent;
    const result = operate(operatorChoice, value1, value2);

    displayElement.textContent = result;
    value1 = "";
    operatorChoice = null;
    isResultDisplayed = true;
}

function backspace() {
    if (isResultDisplayed) return; // Don't delete parts of a final result
    
    let current = displayElement.textContent;
    if (current.length > 1) {
        displayElement.textContent = current.slice(0, -1);
    } else {
        displayElement.textContent = "0";
    }
}

clearAllButton.addEventListener("click", () => {
    clearDisplay();
});

digitButtons.forEach(button => {
    button.addEventListener("click", () => {
        getNumber(button.textContent);
    });
});

operatorButtons.forEach(button => {
    button.addEventListener("click", () => {
        handleOperator(button.textContent);
    });
});

equalsButton.addEventListener("click", () => {
    calculate();
})

decimalButton.addEventListener("click", () => {
    if (isResultDisplayed || awaitingSecondValue) {
        displayElement.textContent = "0.";
        isResultDisplayed = false;
        awaitingSecondValue = false;
    }
    else if (!displayElement.textContent.includes('.')) {
        displayElement.textContent += '.';
    }
});

backspaceButton.addEventListener("click", backspace);

signButton.addEventListener("click", () => {
    let current = displayElement.textContent;

    if (current === "0" || current === "") return;

    if(current.includes("-")) {
        displayElement.textContent = current.replace("-", "");
    }
    else {
        displayElement.textContent = "-" + current;
    }

    if (!operatorChoice){
        value1 = displayElement.textContent;
    }
});

window.addEventListener("keydown", (e) => {
    // 1. Numbers 0-9
    if (e.key >= "0" && e.key <= "9") {
        getNumber(e.key);
    }

    // 2. Operators
    if (["+", "-", "*", "/"].includes(e.key)) {
        handleOperator(e.key);
    }

    // 3. Decimal Point
    if (e.key === ".") {
        decimalButton.click(); // Reuse your existing logic
    }

    // 4. Equals / Enter
    if (e.key === "Enter" || e.key === "=") {
        e.preventDefault(); // Prevent accidental button submits
        calculate();
    }

    // 5. Backspace / Delete
    if (e.key === "Backspace") {
        backspace();
    }

    // 6. Clear (Escape or 'c')
    if (e.key === "Escape" || e.key.toLowerCase() === "c") {
        clearDisplay();
    }
});