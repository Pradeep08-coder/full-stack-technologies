const http = require("http");

const student = {
    id: 101,
    name: "Pradeep",
    department: "Computer Science and Engineering",
    year: 2
};

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(student, null, 2));
});

server.listen(3004, () => {
    console.log("JSON API example: http://localhost:3004");
});
