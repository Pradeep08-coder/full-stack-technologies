const http = require("http");

const server = http.createServer((req, res) => {
    console.log("Request method:", req.method);
    console.log("Requested URL:", req.url);

    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("The server received your request and sent this response.");
});

server.listen(3001, () => {
    console.log("Request-response example: http://localhost:3001");
});
