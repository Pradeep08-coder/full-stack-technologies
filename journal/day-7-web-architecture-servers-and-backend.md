---
title: "Day 7 - Web Architecture, Web Servers and Backend Fundamentals"
date: 2026-12-30
tags: [web-development, browser, client-server, backend, api, mvc, mean, mern]
---

# Day 7 - Web Architecture, Web Servers and Backend Fundamentals

## 1. Aim

To understand the basic architecture of web applications and learn how browsers, frontend technologies, web servers, backend services, APIs and databases communicate with one another.

## 2. Topics Learned

- Browser and client-server architecture.
- Roles of HTML, CSS and JavaScript in frontend development.
- JavaScript functions, arrays, objects and strings in web applications.
- XML and JSON data formats.
- Web servers and the HTTP request-response cycle.
- Backend services and database communication.
- MVC architecture: Model, View and Controller.
- Technology stacks and their components.
- MEAN, MERN and LAMP stacks.
- APIs and REST API fundamentals.
- HTTP methods: GET, POST, PUT and DELETE.
- Middleware and its role in request processing.

## 3. Basic Web Development Architecture

A web application commonly contains a frontend, backend and database.

1. The user interacts with a website through a browser.
2. The frontend displays the interface using HTML, CSS and JavaScript.
3. The browser sends an HTTP request to a web server or backend endpoint.
4. The backend processes the request and applies application logic.
5. The backend may communicate with a database to read or update information.
6. The server sends a response, commonly containing HTML or JSON.
7. The browser displays the result or updates the webpage.

## 4. Frontend Technologies

- HTML defines the structure and content of a webpage.
- CSS controls presentation, styling and responsive layouts.
- JavaScript adds functionality, handles events and updates webpage content.

## 5. XML and JSON

**XML (Extensible Markup Language):** Represents structured information using tags.

**JSON (JavaScript Object Notation):** Represents information using key-value pairs, arrays and nested objects. JSON is widely used for exchanging data through web APIs.

Example JSON:

```json
{
  "student": {
    "name": "Pradeep",
    "course": "Full Stack Development"
  }
}
```

Example XML:

```xml
<student>
  <name>Pradeep</name>
  <course>Full Stack Development</course>
</student>
```

## 6. Web Servers and Backend Services

A web server receives HTTP requests and returns responses. Backend services perform server-side tasks such as validation, authentication, business logic and database operations.

Examples of backend technologies include Node.js with Express.js, Java with Spring Boot, and Python with Django.

## 7. MVC Architecture

- **Model:** Represents application data and data-related rules.
- **View:** Represents the presentation or user interface.
- **Controller:** Handles user input or requests and coordinates between the Model and View.

MVC separates responsibilities and makes application code easier to organise and maintain.

## 8. APIs and HTTP Methods

An API (Application Programming Interface) defines how different software components communicate. A REST API commonly uses HTTP methods to work with resources.

| Method | Purpose |
|---|---|
| GET | Retrieve data |
| POST | Create data |
| PUT | Replace or update a resource |
| DELETE | Remove a resource |

API responses often use JSON. The status code in an HTTP response indicates the result of a request.

## 9. Middleware

Middleware is software that runs between receiving a request and sending a response. In an Express application, middleware can:

- Log incoming requests.
- Parse request data.
- Validate input.
- Check authentication.
- Handle errors.
- Pass control to the next middleware or route handler.

## 10. Full-Stack Technology Stacks

- **MEAN:** MongoDB, Express.js, Angular and Node.js.
- **MERN:** MongoDB, Express.js, React and Node.js.
- **LAMP:** Linux, Apache, MySQL and PHP.

MEAN and MERN use similar backend and database technologies. Their main frontend difference is Angular in MEAN and React in MERN.

## 11. Practical Implementation

Created an interactive learning webpage to explain the architecture and components of a full-stack web application.

The following tasks were performed:

1. Designed a webpage explaining the client-server request flow.
2. Added sections describing frontend and backend responsibilities.
3. Included interactive JSON and XML examples.
4. Created a reference table for common HTTP methods.
5. Explained MVC components and a middleware pipeline.
6. Compared MEAN, MERN and LAMP technology stacks.
7. Added a short multiple-choice question to check understanding.
8. Used CSS media queries to make the page responsive.

## 12. Files Created

- `index.html` - Web architecture learning page.
- `style.css` - Page layout, styling and responsive design.
- `script.js` - Data-format switcher and interactive knowledge check.

## 13. Problems Faced

- Understanding how the browser, frontend, backend and database work together.
- Distinguishing the purpose of a web server from backend application logic.
- Understanding the differences between XML and JSON.
- Learning the responsibilities of Model, View and Controller.
- Understanding where middleware operates in the request-response cycle.
- Comparing the components of MEAN and MERN stacks.

## 14. Solutions

- Studied the client-server request and response flow step by step.
- Separated frontend, server and database responsibilities.
- Compared equivalent sample data represented in XML and JSON.
- Reviewed each MVC component with its individual responsibility.
- Used a middleware pipeline to understand request processing.
- Compared MEAN and MERN by identifying their shared and different technologies.

## 15. Testing

- Opened the webpage in a browser and checked that all sections displayed correctly.
- Switched between the JSON and XML examples.
- Checked that the displayed descriptions changed with the selected format.
- Tested the HTTP methods reference table.
- Tested the knowledge-check question with correct, incorrect and empty answers.
- Checked the page layout at desktop and mobile screen sizes.
- Used browser Developer Tools to inspect the page and check for JavaScript errors.

## 16. Outcome

Understood the basic architecture of a full-stack web application, the role of web servers and backend services, the purpose of APIs and middleware, and the differences between MVC, MEAN and MERN. Developed an interactive webpage to revise these concepts.

## 17. Homework

1. Draw the request-response flow of a web application.
2. Practise converting a small student record between JSON and XML.
3. Identify GET, POST, PUT and DELETE operations in a sample application.
4. Study the basic structure of an Express.js server.
5. Explore how middleware is added to an Express application.

## 18. Conclusion

Today, I learned how the different parts of a web application communicate, from the browser and frontend to the backend and database. I also studied APIs, middleware, MVC architecture and popular full-stack technology stacks. This knowledge provides a foundation for learning backend development with Node.js and Express.js.

Day 7 completed - Web Architecture, Web Servers and Backend Fundamentals.
