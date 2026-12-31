// Exercise 2: Explore Node.js built-in modules.

const os = require("os");
const path = require("path");

console.log("Operating System Information");
console.log("Platform:", os.platform());
console.log("Architecture:", os.arch());
console.log("Available memory (bytes):", os.freemem());

console.log("\nPath Information");
console.log("Current file:", __filename);
console.log("File name:", path.basename(__filename));
console.log("File extension:", path.extname(__filename));
console.log("Directory:", path.dirname(__filename));
