const http = require("http");

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end(`HTTP method received: ${req.method}\nURL requested: ${req.url}`);
});

server.listen(3002, () => {
    console.log("HTTP methods example: http://localhost:3002");
    console.log("Open the URL in a browser to send a GET request.");
    console.log("Use a tool such as Postman or curl to try other methods.");
});
