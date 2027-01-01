# Day 9 – Building a Basic Web Server Using Node.js

## Aim
To understand how a web server communicates with a browser and to create a basic HTTP server using the built-in Node.js `http` module.

## Topics Learned
- Meaning and purpose of a web server.
- Basics of the HTTP request and response cycle.
- Node.js built-in HTTP module.
- Creating a server using `http.createServer()`.
- Request and response objects.
- HTTP methods and status codes.
- URL routing.
- Response headers and content types.
- Sending JSON data from a server.

## Introduction to Web Servers
A web server receives requests from clients such as web browsers and sends responses. A client requests a resource using HTTP, and the server processes the request before returning a response.

## HTTP Protocol
HTTP is the communication protocol used between a client and a web server. A request includes details such as a method and URL. A response includes a status code, headers and an optional response body.

Common methods:
- **GET:** Retrieve information.
- **POST:** Submit information to the server.
- **PUT:** Replace or update a resource.
- **DELETE:** Remove a resource.

## Node.js HTTP Module
Node.js provides the built-in `http` module to create HTTP servers without installing an additional package. The module can be imported using:

```javascript
const http = require("http");
```

## Creating a Basic Server
The `http.createServer()` method creates a server and accepts a callback function. The callback receives the request (`req`) and response (`res`) objects.

```javascript
const http = require("http");

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Hello from Node.js Server!");
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
```

## Request and Response
The request object contains information sent by the client, such as `req.method` and `req.url`. The response object is used to send data back. The `res.writeHead()` method sets the status code and headers, while `res.end()` finishes the response.

## HTTP Methods and Status Codes
Status codes describe the result of a request:
- **200 OK:** Request completed successfully.
- **201 Created:** A resource was created.
- **400 Bad Request:** The request is invalid.
- **404 Not Found:** The requested resource does not exist.
- **405 Method Not Allowed:** The method is not supported for that route.
- **500 Internal Server Error:** The server encountered an error.

## Routing
Routing means sending different responses based on the requested URL path. In this activity, the server handles `/`, `/about`, `/contact` and `/api/student`. An unknown path receives a 404 response.

## JSON Responses
JSON is a lightweight data format used to exchange structured information. A server can send a JavaScript object as JSON by using `JSON.stringify()` and setting the response content type to `application/json`.

## Practical Implementation
A Node.js HTTP server was created using the built-in `http` module. Separate route modules were used for the home, about and contact pages. Additional exercises demonstrate a basic server, request details, routing, and JSON responses.

## Files Created
- `javascript-practice/nodejs-http-server/README.md`
- `javascript-practice/nodejs-http-server/package.json`
- `javascript-practice/nodejs-http-server/server.js`
- `javascript-practice/nodejs-http-server/routes/home.js`
- `javascript-practice/nodejs-http-server/routes/about.js`
- `javascript-practice/nodejs-http-server/routes/contact.js`
- `javascript-practice/nodejs-http-server/exercises/basic-server.js`
- `javascript-practice/nodejs-http-server/exercises/request-response.js`
- `javascript-practice/nodejs-http-server/exercises/routing.js`
- `javascript-practice/nodejs-http-server/exercises/json-response.js`

## Problems Faced
- Understanding the difference between a request and a response.
- Handling multiple URL paths in one server.
- Choosing the correct response status code and content type.
- Understanding why a Node.js server cannot run directly on GitHub Pages.

## Solutions
- Practised reading the `req.method` and `req.url` properties.
- Used URL path conditions to select the correct route handler.
- Set response headers with `res.writeHead()` before sending the response.
- Ran the backend server locally using Node.js and used GitHub Pages only to publish static learning content and links.

## Testing
1. Open the terminal in the `nodejs-http-server` folder.
2. Run `node server.js` or `npm start`.
3. Open `http://localhost:3000/` and verify the home page.
4. Visit `/about` and `/contact` to test routing.
5. Visit `/api/student` and verify the JSON response.
6. Visit an unknown path such as `/missing` and verify the 404 response.
7. Stop the server using `Ctrl + C`.

## Outcome
Successfully created a basic Node.js HTTP server and practised request handling, response headers, status codes, URL routing and JSON responses.

## Homework
- Add one more route named `/services`.
- Change the student JSON object and add two more properties.
- Research the difference between HTTP and HTTPS.
- Try sending a POST request and learn how request data is received.

## Conclusion
This activity provided practical knowledge of how a web server works and how Node.js can handle HTTP requests and send responses. It forms a foundation for learning Express.js and backend application development.
