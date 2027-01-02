const http = require("http");

const students = [
    { id: 101, name: "Pradeep", department: "CSE" },
    { id: 102, name: "Anu", department: "IT" }
];

const server = http.createServer((req, res) => {
    const url = req.url;

    if (req.method === "GET" && url === "/") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end("<h1>Welcome to the Web Server</h1><p>Day 10 backend practice using Node.js.</p>");
    } else if (req.method === "GET" && url === "/about") {
        res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("This server demonstrates client-server communication and backend services.");
    } else if (req.method === "GET" && url === "/api/students") {
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ success: true, data: students }, null, 2));
    } else {
        res.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({ success: false, message: "Route not found" }));
    }
});

server.listen(3000, () => {
    console.log("Web server is running at http://localhost:3000");
});
