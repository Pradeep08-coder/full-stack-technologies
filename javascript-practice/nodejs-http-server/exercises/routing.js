const http = require("http");

const server = http.createServer((req, res) => {
    const path = new URL(req.url, `http://${req.headers.host}`).pathname;
    const pages = {
        "/": "Home Page",
        "/about": "About Page",
        "/contact": "Contact Page"
    };

    if (req.method !== "GET") {
        res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8", "Allow": "GET" });
        res.end("405 - Method Not Allowed");
        return;
    }

    if (pages[path]) {
        res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
        res.end(pages[path]);
    } else {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("404 - Page Not Found");
    }
});

server.listen(3001, () => {
    console.log("Routing exercise: http://localhost:3001");
});
