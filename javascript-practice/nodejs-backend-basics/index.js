// Day 8: Main Node.js program
// Importing custom modules using CommonJS.

const greet = require("./modules/greeting");
const calculator = require("./modules/calculator");

console.log("Welcome to Node.js!");
console.log(greet("Pradeep"));

console.log("\nCalculator Module");
console.log("Addition:", calculator.add(12, 8));
console.log("Subtraction:", calculator.subtract(12, 8));
console.log("Multiplication:", calculator.multiply(12, 8));
console.log("Division:", calculator.divide(12, 8));
