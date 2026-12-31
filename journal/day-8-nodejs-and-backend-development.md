# Day 8 – Introduction to Node.js and Backend Development

## Aim
To understand Node.js and learn how to execute JavaScript outside the browser, use modules, and perform basic file operations.

## Topics Learned
- Introduction to Node.js
- Difference between browser JavaScript and Node.js
- Running JavaScript files using the Node.js runtime
- CommonJS modules using `require()` and `module.exports`
- Built-in modules: `os`, `path`, and `fs`
- Creating and importing custom modules
- npm and the purpose of `package.json`

## Introduction to Node.js
Node.js is a JavaScript runtime that allows JavaScript code to run outside a web browser. It is commonly used to build backend services, APIs, command-line tools, and other server-side applications.

## Running JavaScript with Node.js
A JavaScript file can be executed from the terminal with the command:

```bash
node filename.js
```

The `node --version` command checks the installed Node.js version, while `npm --version` checks the npm version.

## Modules in Node.js
Modules help divide a program into smaller, reusable files. In this practice, CommonJS syntax was used:
- `require()` imports a module.
- `module.exports` makes a function or object available to other files.

A calculator module was created with addition, subtraction, multiplication, and division functions. A separate greeting module was also created and imported into the main program.

## Built-in Modules
Node.js provides built-in modules that can be used without installing extra packages.

- **os:** provides operating-system information such as platform, architecture, and available memory.
- **path:** provides utilities for working with file and directory paths.
- **fs:** provides file-system operations such as reading and writing files.

## npm and package.json
npm is the package manager commonly used with Node.js. The `package.json` file stores project information and scripts. The `start` script in this project runs the main file with `npm start`.

## Practical Implementation
The following programs were created and tested:
1. A Hello World program executed with Node.js.
2. A program that displays operating-system and file-path information.
3. A program that writes text to a file and reads it back.
4. Custom greeting and calculator modules imported into the main program.

## Files Created
- `javascript-practice/nodejs-backend-basics/README.md`
- `javascript-practice/nodejs-backend-basics/package.json`
- `javascript-practice/nodejs-backend-basics/index.js`
- `javascript-practice/nodejs-backend-basics/modules/calculator.js`
- `javascript-practice/nodejs-backend-basics/modules/greeting.js`
- `javascript-practice/nodejs-backend-basics/exercises/hello-world.js`
- `javascript-practice/nodejs-backend-basics/exercises/built-in-modules.js`
- `javascript-practice/nodejs-backend-basics/exercises/file-system.js`

## Problems Faced
- Understanding how Node.js differs from JavaScript running in a browser.
- Learning how to export a function from one file and import it into another.
- Understanding how to build a file path safely when working with files.

## Solutions
- Practised running separate JavaScript files using the `node` command.
- Used `module.exports` and `require()` to connect custom modules.
- Used the built-in `path.join()` method to create a reliable path for the sample text file.

## Testing
Run the following commands from the `nodejs-backend-basics` folder:

```bash
npm start
node exercises/hello-world.js
node exercises/built-in-modules.js
node exercises/file-system.js
```

Check that the main program displays the greeting and calculator results, the built-in modules program displays system and path information, and the file-system program writes and reads `sample.txt`.

## Outcome
Learned the basics of Node.js, executed JavaScript outside the browser, created reusable modules, explored built-in modules, and performed basic file operations.

## Homework
1. Add a modulus function to the calculator module.
2. Create a custom module that converts Celsius to Fahrenheit.
3. Use the `fs` module to append a new line to a text file.
4. Research the difference between synchronous and asynchronous file operations.

## Conclusion
This practice introduced the Node.js runtime and basic backend development concepts. It also provided hands-on experience with modules, npm project configuration, and file-system operations.
