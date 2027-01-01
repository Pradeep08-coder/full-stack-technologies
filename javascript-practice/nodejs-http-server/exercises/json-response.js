const http = require("http");

const student = {
    name: "Pradeep S",
    course: "Computer Science and Engineering",
    topic: "Node.js HTTP Server",
    day: 9
};

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(student, null, 2));
});

server.listen(3001, () => {
    console.log("JSON exercise: http://localhost:3001");
});
