module.exports = (req, res) => {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(`<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Home | Node.js Server</title></head>
<body>
    <h1>Hello from Node.js HTTP Server!</h1>
    <p>This is the home route.</p>
    <nav><a href="/about">About</a> | <a href="/contact">Contact</a> | <a href="/api/student">Student JSON</a></nav>
</body>
</html>`);
};
