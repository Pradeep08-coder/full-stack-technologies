const http = require("http");

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Hello from my first Node.js web server!");
});

server.listen(3001, () => {
    console.log("Basic server running at http://localhost:3001");
});
