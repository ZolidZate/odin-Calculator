let currentNumber = "";
const displayElement = document.getElementById("display");
const digitButtons = document.querySelectorAll(".digit");
const clearAllButton = document.querySelector("#ce");


function addNumbers (num1, num2){
    return num1 + num2;
}

function subtractNumbers (num1, num2){
    return num1 - num2;
}

function multiplyNumbers (num1, num2){
    return num1 * num2;
}

function divideNumbers (num1, num2) {

    if(num2 === 0){
        alert("I'm sorry, Dave. I'm afraid I can't do that.");
    }
    else {
        return num1 / num2;
    }
}

function operate (num1, operator, num2){
    let result;

    switch (operator) {
        case "+":
            result = addNumbers(num1, num2);
            break;
        case "-":
            result = subtractNumbers(num1, num2);
            break;
        case "*":
            result = multiplyNumbers(num1, num2);
            break;
        case "/":
            result = divideNumbers(num1, num2);
            break;
        default:
            console.log("Unexpected error!!!");
    }
}

function updateNumber(digit) {
    if (currentNumber === "0" && digit === "0") return;

    currentNumber += digit;
    displayElement.textContent = currentNumber;
}

function clearDisplay() {
    displayElement.textContent = "";
}

clearAllButton.addEventListener("click", () => {
    clearDisplay();
});

digitButtons.forEach(button => {
    button.addEventListener("click", () => {
        updateNumber(button.textContent);
    });
});