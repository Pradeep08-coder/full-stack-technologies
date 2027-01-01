const http = require("http");
const homeRoute = require("./routes/home");
const aboutRoute = require("./routes/about");
const contactRoute = require("./routes/contact");

const PORT = 3000;

const server = http.createServer((req, res) => {
    const path = new URL(req.url, `http://${req.headers.host}`).pathname;

    if (req.method !== "GET") {
        res.writeHead(405, { "Content-Type": "text/plain; charset=utf-8", "Allow": "GET" });
        res.end("405 - Method Not Allowed");
        return;
    }

    if (path === "/") {
        homeRoute(req, res);
    } else if (path === "/about") {
        aboutRoute(req, res);
    } else if (path === "/contact") {
        contactRoute(req, res);
    } else if (path === "/api/student") {
        res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
        res.end(JSON.stringify({
            name: "Pradeep S",
            learning: "Full Stack Technologies",
            currentTopic: "Node.js HTTP Server"
        }, null, 2));
    } else {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("404 - Page Not Found");
    }
});

server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
    console.log("Press Ctrl + C to stop the server.");
});
