function getNumbers() {
    const firstValue = document.getElementById("firstNumber").value;
    const secondValue = document.getElementById("secondNumber").value;

    if (firstValue.trim() === "" || secondValue.trim() === "") {
        showResult("Please enter both numbers.");
        return null;
    }

    return [Number(firstValue), Number(secondValue)];
}

function showResult(answer) {
    document.getElementById("result").textContent = answer;
}

function addNumbers() {
    const numbers = getNumbers();
    if (numbers !== null) showResult(numbers[0] + numbers[1]);
}

function subtractNumbers() {
    const numbers = getNumbers();
    if (numbers !== null) showResult(numbers[0] - numbers[1]);
}

function multiplyNumbers() {
    const numbers = getNumbers();
    if (numbers !== null) showResult(numbers[0] * numbers[1]);
}

function divideNumbers() {
    const numbers = getNumbers();
    if (numbers === null) return;

    if (numbers[1] === 0) {
        showResult("Cannot divide by zero.");
    } else {
        showResult(numbers[0] / numbers[1]);
    }
}

document.getElementById("add").addEventListener("click", addNumbers);
document.getElementById("subtract").addEventListener("click", subtractNumbers);
document.getElementById("multiply").addEventListener("click", multiplyNumbers);
document.getElementById("divide").addEventListener("click", divideNumbers);
