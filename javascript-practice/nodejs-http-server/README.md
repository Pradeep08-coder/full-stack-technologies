# Day 9 – Building a Basic Web Server Using Node.js

## Aim
Create a basic web server using Node.js built-in `http` module and understand how requests and responses work.

## Requirements
- Node.js installed
- Visual Studio Code or another code editor
- A web browser or terminal

## Folder contents
- `server.js` – main server with simple URL routing.
- `routes/home.js`, `routes/about.js`, `routes/contact.js` – route handlers.
- `exercises/basic-server.js` – smallest working HTTP server.
- `exercises/request-response.js` – request details and response headers.
- `exercises/routing.js` – URL path routing and 404 response.
- `exercises/json-response.js` – send JSON data.

## Run the main server
Open a terminal in this folder and run:

```bash
node server.js
```

Open these URLs in a browser:
- http://localhost:3000/
- http://localhost:3000/about
- http://localhost:3000/contact
- http://localhost:3000/api/student

Stop the server with `Ctrl + C`.

## Run individual exercises
Run one exercise at a time:

```bash
node exercises/basic-server.js
node exercises/request-response.js
node exercises/routing.js
node exercises/json-response.js
```

Each exercise uses port 3001. Stop the current server with `Ctrl + C` before starting another exercise.

## Expected learning
You should be able to explain the HTTP request/response cycle, create a server with `http.createServer()`, inspect request properties, set status codes and headers, route URLs, and return JSON.

## Important
These are learning servers for local practice. GitHub Pages hosts static files and cannot run Node.js backend servers. Use the GitHub repository to view the source and run the server locally with Node.js.
