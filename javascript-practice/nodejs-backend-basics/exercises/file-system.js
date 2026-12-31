// Exercise 3: Write to and read from a file using the fs module.

const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "sample.txt");
const message = "Node.js can create, write, and read files.";

fs.writeFileSync(filePath, message, "utf8");
console.log("File written successfully.");

const fileContent = fs.readFileSync(filePath, "utf8");
console.log("Content read from file:");
console.log(fileContent);
