const http = require("http");

const server = http.createServer((req, res) => {
    if (req.url === "/created") {
        res.writeHead(201, { "Content-Type": "text/plain" });
        res.end("201 Created: A resource was created.");
    } else if (req.url === "/missing") {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("404 Not Found: The requested resource does not exist.");
    } else {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("200 OK: The request was successful.");
    }
});

server.listen(3003, () => {
    console.log("Status code example: http://localhost:3003");
    console.log("/created and /missing demonstrate other status codes.");
});
