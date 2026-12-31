// Custom module: basic calculator functions.

function add(firstNumber, secondNumber) {
  return firstNumber + secondNumber;
}

function subtract(firstNumber, secondNumber) {
  return firstNumber - secondNumber;
}

function multiply(firstNumber, secondNumber) {
  return firstNumber * secondNumber;
}

function divide(firstNumber, secondNumber) {
  if (secondNumber === 0) {
    return "Cannot divide by zero";
  }

  return firstNumber / secondNumber;
}

module.exports = {
  add,
  subtract,
  multiply,
  divide
};
