
# Study Experiment 02
## Study of Full Stack Frameworks and Their Installation

### 1. Aim
To study popular full-stack development technologies and understand their installation and basic usage.

### 2. Node.js

**Introduction:**
Node.js is a JavaScript runtime environment that allows JavaScript to execute outside the browser.

**Uses:**
- Building backend applications.
- Creating APIs.
- Handling server requests.
- Managing packages using npm.

**Installation:**
1. Visit https://nodejs.org/
2. Download the LTS version.
3. Run the installer.
4. Complete the installation.
5. Open Command Prompt.

**Verification:**
```bash
node -v
npm -v
```

### 3. Express.js

**Introduction:**
Express.js is a lightweight web framework built on Node.js. It is used to develop servers and REST APIs.

**Uses:**
- Creating web servers.
- Handling HTTP requests.
- Developing REST APIs.
- Managing routes and middleware.

**Installation:**

Create a project folder and open it in the terminal.

```bash
mkdir my-first-node-app
cd my-first-node-app
npm init -y
npm install express
```

Create `server.js`:

```javascript
const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send('Hello from Express!');
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});
```

**Run:**
```bash
node server.js
```

Open http://localhost:3000/

Expected output:
Hello from Express!

### 4. Angular

**Introduction:**
Angular is a TypeScript-based frontend framework used to build dynamic and structured web applications.

**Uses:**
- Single-page applications.
- Component-based development.
- Form handling.
- Routing and data binding.

**Installation:**

Install Node.js first.

```bash
npm install -g @angular/cli
```

Verify:
```bash
ng version
```

Create a project:
```bash
ng new my-first-angular-app
```

Run:
```bash
cd my-first-angular-app
ng serve --open
```

Expected output:
Angular application opens in the browser at http://localhost:4200/

### 5. React.js

**Introduction:**
React.js is a JavaScript library used to develop interactive user interfaces using reusable components.

**Uses:**
- Building user interfaces.
- Component-based development.
- Managing application state.
- Developing single-page applications.

**Installation:**

Create a React project using Vite:

```bash
npm create vite@latest my-first-react-app -- --template react
```

Move into the project:
```bash
cd my-first-react-app
npm install
```

Run:
```bash
npm run dev
```

Open the local URL displayed in the terminal, usually http://localhost:5173/

Expected output:
A React application opens in the browser.

### 6. MongoDB

**Introduction:**
MongoDB is a NoSQL database that stores data in flexible, document-oriented formats.

**Uses:**
- Storing application data.
- Managing user information.
- Handling large collections of documents.
- Supporting backend applications.

**Installation:**

1. Visit https://www.mongodb.com/try/download/community
2. Download MongoDB Community Server for Windows.
3. Run the installer.
4. Follow the installation instructions.
5. Add MongoDB's `bin` folder to the system PATH if required.

**Verification:**
```bash
mongod --version
mongosh --version
```

**Starting MongoDB:**
If MongoDB is installed as a Windows service, it may start automatically. Otherwise, start the MongoDB server using the appropriate service or command configuration.

Open another terminal and run:
```bash
mongosh
```

Expected output:
MongoDB Shell connects to the MongoDB server.

### 7. Comparison of Technologies

| Technology | Type | Main Purpose |
|---|---|---|
| Node.js | Runtime | Executes JavaScript on the server |
| Express.js | Backend framework | Creates servers and APIs |
| Angular | Frontend framework | Builds web applications |
| React.js | UI library | Builds interactive interfaces |
| MongoDB | NoSQL database | Stores application data |

### 8. Result
Studied Node.js, Express.js, Angular, React.js and MongoDB, including their purposes, installation procedures and basic verification commands.
