# Day 10 - Web Servers and Backend Services

## Aim
To understand web servers, client-server architecture, HTTP communication, backend services and APIs, and to implement a basic web server using Node.js.

## Topics Learned
- Client-server architecture
- Web servers and application servers
- Request and response cycle
- HTTP and HTTPS basics
- HTTP methods and status codes
- Backend services and their responsibilities
- APIs and REST fundamentals
- JSON data exchange
- Static and dynamic responses

## Introduction to Web Servers
A web server is software that receives requests from clients, processes them and returns responses. A browser acts as a client when it requests a webpage or resource.

Examples of web server software include Apache HTTP Server, Nginx and Microsoft IIS. Node.js can also be used to create a web server using its built-in HTTP module.

## Client-Server Architecture
The client sends a request to a server. The server processes the request and sends a response. The browser then displays or uses the returned information.

A typical request-response flow is:
1. The user enters a URL or performs an action in the browser.
2. The browser sends an HTTP request.
3. The server receives and processes the request.
4. The backend may apply business logic or communicate with a database.
5. The server sends an HTTP response.
6. The browser displays the result.

## HTTP and HTTPS
HTTP stands for Hypertext Transfer Protocol. It defines how clients and servers exchange requests and responses. HTTPS is HTTP protected using TLS encryption, helping protect data while it travels between client and server.

## HTTP Methods
- GET – retrieve a resource.
- POST – submit data, commonly to create a resource.
- PUT – replace a resource.
- PATCH – partially update a resource.
- DELETE – remove a resource.

## HTTP Status Codes
- 200 OK – request succeeded.
- 201 Created – a resource was created.
- 400 Bad Request – request data is invalid.
- 401 Unauthorized – authentication is required or has failed.
- 403 Forbidden – access is not permitted.
- 404 Not Found – requested resource was not found.
- 500 Internal Server Error – an unexpected server-side problem occurred.

## Backend Services
Backend services run on the server side. They handle business logic, validate input, manage authentication and authorization, communicate with databases, process files and provide data through APIs.

## APIs and JSON
An API is an interface that allows software components to communicate. A REST-style API commonly exposes resources through URLs and uses HTTP methods to perform operations.

JSON (JavaScript Object Notation) is a lightweight text format commonly used to exchange structured data between frontend and backend applications.

Example:
```json
{
  "id": 101,
  "name": "Pradeep",
  "department": "CSE"
}
```

## Static and Dynamic Responses
A static response returns predefined content, such as a fixed HTML page or image. A dynamic response is generated based on a request, application logic or data.

## Practical Implementation
A basic web server was created using Node.js and the built-in HTTP module. It responds to the home and about routes and returns student information as JSON through an API route. Additional exercises demonstrate request and response details, HTTP methods, status codes, JSON output and simple backend logic.

## Files Created
- `javascript-practice/webserver-and-backend-services/README.md`
- `javascript-practice/webserver-and-backend-services/package.json`
- `javascript-practice/webserver-and-backend-services/server.js`
- `javascript-practice/webserver-and-backend-services/exercises/request-response.js`
- `javascript-practice/webserver-and-backend-services/exercises/http-methods.js`
- `javascript-practice/webserver-and-backend-services/exercises/status-codes.js`
- `javascript-practice/webserver-and-backend-services/exercises/json-api.js`
- `javascript-practice/webserver-and-backend-services/exercises/backend-workflow.js`

## Problems Faced
- Understanding the difference between a web server and a backend service.
- Identifying the purpose of HTTP methods and status codes.
- Understanding how JSON is returned by an API.

## Solutions
- Followed the client-server request-response flow step by step.
- Practised common HTTP methods and status codes with separate routes.
- Used the JSON.stringify() method and the application/json response header to return JSON data.

## Testing
1. Run `node server.js` from the practice folder.
2. Open `http://localhost:3000/` to view the welcome response.
3. Open `http://localhost:3000/about` to view the about response.
4. Open `http://localhost:3000/api/students` to view student data in JSON.
5. Open an unknown route to check the 404 response.
6. Run each exercise using the commands in the folder README.

## Outcome
Understood the role of web servers and backend services, the HTTP request-response cycle, common HTTP methods and status codes, and how APIs exchange JSON data. Implemented a basic Node.js HTTP server.

## Homework
1. Add a `/api/health` route that returns a JSON message indicating that the server is running.
2. Add another student to the sample student list.
3. Create a route that returns a 404 response for an unknown student ID.
4. Explain the difference between frontend, backend and database in your own words.

## Conclusion
This activity provided practical knowledge of web servers, backend services and API communication. It also prepared the foundation for learning Express.js and database-connected backend applications.
