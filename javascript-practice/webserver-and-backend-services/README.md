# Day 10 – Web Servers and Backend Services

## Aim
Understand how browsers communicate with web servers, how backend services process requests, and how APIs exchange data.

## Topics covered
- Client-server architecture and request-response flow
- Web servers and application servers
- HTTP and HTTPS basics
- HTTP methods: GET, POST, PUT, PATCH and DELETE
- Common HTTP status codes
- Backend service responsibilities
- APIs and REST basics
- JSON data exchange
- Static and dynamic responses
- Basic routing using Node.js built-in HTTP module

## Requirements
- Node.js installed
- Visual Studio Code
- A web browser

Check Node.js and npm:
```bash
node --version
npm --version
```

## Run the examples
Open a terminal in this folder and run:
```bash
node server.js
```
Then visit http://localhost:3000 in a browser.

Other exercises can be run individually:
```bash
node exercises/request-response.js
node exercises/http-methods.js
node exercises/status-codes.js
node exercises/json-api.js
node exercises/backend-workflow.js
```

## Routes in the main server
- `/` – welcome page
- `/about` – explains the server
- `/api/students` – returns sample student data as JSON
- Any other path – returns a 404 response

## Important note
This is a learning server running locally on your computer. GitHub Pages hosts static files and does not run Node.js backend code.

## Related journal
[Day 10 – Web Servers and Backend Services](../../journal/day-10-web-servers-and-backend-services.md)
