const http = require("http");

const server = http.createServer((req, res) => {
    console.log("Request method:", req.method);
    console.log("Requested URL:", req.url);

    res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8",
        "X-Practice-Server": "Node.js"
    });

    res.end(`<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>Request and Response</title></head>
<body>
    <h1>Request and Response Example</h1>
    <p>Method: ${req.method}</p>
    <p>URL: ${req.url}</p>
    <p>Check the terminal to see the request details.</p>
</body>
</html>`);
});

server.listen(3001, () => {
    console.log("Request/response exercise: http://localhost:3001");
});
