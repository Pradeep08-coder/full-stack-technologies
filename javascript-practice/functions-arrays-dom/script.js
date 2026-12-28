
// ==========================================
// 1. FUNCTION DECLARATION
// ==========================================

function addNumbers(a, b) {
    return a + b;
}

document.getElementById("addBtn").addEventListener("click", function () {
    const num1 = Number(document.getElementById("num1").value);
    const num2 = Number(document.getElementById("num2").value);

    if (
        document.getElementById("num1").value.trim() === "" ||
        document.getElementById("num2").value.trim() === ""
    ) {
        document.getElementById("functionResult").textContent =
            "Please enter both numbers.";
        return;
    }

    const result = addNumbers(num1, num2);

    document.getElementById("functionResult").textContent =
        "Addition Result: " + result;
});


// ==========================================
// 2. ARROW FUNCTION
// ==========================================

const square = number => number * number;

document.getElementById("squareBtn").addEventListener("click", function () {
    const value = document.getElementById("squareInput").value;

    if (value.trim() === "") {
        document.getElementById("squareResult").textContent =
            "Please enter a number.";
        return;
    }

    const result = square(Number(value));

    document.getElementById("squareResult").textContent =
        "Square: " + result;
});


// ==========================================
// 3. ARRAY METHODS
// ==========================================

let fruits = ["Apple", "Banana", "Orange"];

const arrayDisplay = document.getElementById("arrayDisplay");
const arrayResult = document.getElementById("arrayResult");

function displayArray() {
    arrayDisplay.textContent = "Current Array: " + fruits.join(", ");
}

displayArray();

// PUSH - Add an element at the end
document.getElementById("pushBtn").addEventListener("click", function () {
    const fruit = document.getElementById("arrayInput").value.trim();

    if (fruit === "") {
        arrayResult.textContent = "Please enter a fruit.";
        return;
    }

    fruits.push(fruit);

    arrayResult.textContent = fruit + " added using push().";
    document.getElementById("arrayInput").value = "";

    displayArray();
});

// POP - Remove the last element
document.getElementById("popBtn").addEventListener("click", function () {
    if (fruits.length === 0) {
        arrayResult.textContent = "The array is empty.";
        return;
    }

    const removed = fruits.pop();

    arrayResult.textContent = "Removed: " + removed;
    displayArray();
});

// SHIFT - Remove the first element
document.getElementById("shiftBtn").addEventListener("click", function () {
    if (fruits.length === 0) {
        arrayResult.textContent = "The array is empty.";
        return;
    }

    const removed = fruits.shift();

    arrayResult.textContent = "Removed: " + removed;
    displayArray();
});

// UNSHIFT - Add an element at the beginning
document.getElementById("unshiftBtn").addEventListener("click", function () {
    const fruit = document.getElementById("arrayInput").value.trim();

    if (fruit === "") {
        arrayResult.textContent = "Please enter a fruit.";
        return;
    }

    fruits.unshift(fruit);

    arrayResult.textContent = fruit + " added using unshift().";
    document.getElementById("arrayInput").value = "";

    displayArray();
});


// ==========================================
// 4. MAP, FILTER AND REDUCE
// ==========================================

const numbers = [10, 20, 30, 40, 50];

const methodResult = document.getElementById("methodResult");

// MAP - Multiply each number by 2
document.getElementById("mapBtn").addEventListener("click", function () {
    const result = numbers.map(number => number * 2);

    methodResult.textContent = "Map Result: " + result.join(", ");
});

// FILTER - Select numbers greater than 25
document.getElementById("filterBtn").addEventListener("click", function () {
    const result = numbers.filter(number => number > 25);

    methodResult.textContent = "Filter Result: " + result.join(", ");
});

// REDUCE - Calculate the sum
document.getElementById("reduceBtn").addEventListener("click", function () {
    const result = numbers.reduce((total, number) => total + number, 0);

    methodResult.textContent = "Reduce Result (Sum): " + result;
});


// ==========================================
// 5. DOM MANIPULATION
// ==========================================

// Change HTML text
document.getElementById("changeTextBtn").addEventListener("click", function () {
    document.getElementById("domText").textContent =
        "Hello! The webpage content has been changed using JavaScript DOM.";
});

// Change text color
document.getElementById("changeColorBtn").addEventListener("click", function () {
    const text = document.getElementById("domText");

    text.style.color = text.style.color === "red" ? "blue" : "red";
});


// ==========================================
// 6. EVENT HANDLING
// ==========================================

document.getElementById("greetBtn").addEventListener("click", function () {
    const name = document.getElementById("nameInput").value.trim();

    if (name === "") {
        document.getElementById("greetingResult").textContent =
            "Please enter your name.";
        return;
    }

    document.getElementById("greetingResult").textContent =
        "Hello, " + name + "! Welcome to JavaScript.";
});


// ==========================================
// END OF DAY 5 PRACTICE
// ==========================================

console.log("Day 5 JavaScript Practice Loaded Successfully!");
