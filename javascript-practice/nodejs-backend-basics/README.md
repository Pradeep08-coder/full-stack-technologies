# Day 8 – Node.js and Backend Basics

## Aim
Learn how to run JavaScript outside the browser and understand the fundamentals of Node.js, npm, modules, and file operations.

## Requirements
- Node.js installed
- Visual Studio Code or another code editor
- Terminal / PowerShell

Check the installation:

```bash
node --version
npm --version
```

## Project Structure

```text
nodejs-backend-basics/
├── README.md
├── package.json
├── index.js
├── modules/
│   ├── calculator.js
│   └── greeting.js
└── exercises/
    ├── hello-world.js
    ├── built-in-modules.js
    └── file-system.js
```

## Run the Programs

Open the terminal in this folder and run:

```bash
npm start
node exercises/hello-world.js
node exercises/built-in-modules.js
node exercises/file-system.js
```

The file-system exercise creates or updates `sample.txt` in the same folder as the exercise file.

## Concepts Covered
1. Node.js and JavaScript outside the browser
2. Running JavaScript files with Node.js
3. CommonJS modules: `require()` and `module.exports`
4. Built-in modules: `os`, `path`, and `fs`
5. npm and `package.json`
6. Basic file reading and writing

## Expected Outcome
Run simple Node.js programs, import reusable custom modules, use built-in modules, and read/write a text file.

## Next
Day 9: Build a basic web server using Node.js.
