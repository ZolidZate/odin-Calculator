let currentNumber = "";
const displayElement = document.getElementById("display");
const digitButtons = document.querySelectorAll(".digit");
const clearAllButton = document.querySelector("#ce");
const operatorButtons = document.querySelectorAll(".operator");
const equalsButton = document.getElementById("equals");
const decimalButton = document.getElementById("decimal");

let value1 = "";
let value2 = "";
let awaitingSecondValue = false;
let operatorChoice = null;

function operate (operator, num1, num2){
    num1 = Number(num1);
    num2 = Number(num2);

    switch (operator) {
        case "+": return num1 + num2;
        case "-": return num1 - num2;
        case "*": return num1 * num2;
        case "/": return num2 === 0 ? "I'm sorry Dave, I'm affraid I cannot do that." : num1 / num2;
        default: return null;
    }
}

function clearDisplay() {
    currentNumber = "";
    value1 = "";
    awaitingSecondValue = false;
    operatorChoice = "";
    displayElement.textContent = "";
}

function getNumber(number) {
    if (awaitingSecondValue) {
        displayElement.textContent = number;
        awaitingSecondValue = false;
    }

    else {
        displayElement.textContent = displayElement.textContent === "0" ? number : displayElement.textContent + number;
    }
}

function handleOperator(nextOperator) {
    if (value1 !== "" && value2 !== "") {
        const result = operate(operatorChoice, value1, value2);
        displayElement.textContent = result;
        value1 = result;
        value2 = "";
    }

    value1 = displayElement.textContent;
    operatorChoice = nextOperator;
    awaitingSecondValue = true;
}

function calculate () {
    if (operatorChoice === null || awaitingSecondValue) return;

    const value2 = displayElement.textContent;
    const result = operate(operatorChoice, parseFloat(value1), parseFloat(value2));

    displayElement.textContent = result;

    value1 = result;
    operatorChoice = null;
    awaitingSecondValue = true;
}

clearAllButton.addEventListener("click", () => {
    clearDisplay();
});

digitButtons.forEach(button => {
    button.addEventListener("click", () => {
        // updateNumber(button.textContent);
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
    if(!displayElement.textContent.includes('.')) {
        displayElement.textContent += '.';
    };
});