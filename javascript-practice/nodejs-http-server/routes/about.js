module.exports = (req, res) => {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(`<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>About</title></head>
<body>
    <h1>About This Practice</h1>
    <p>This server was created to learn Node.js HTTP fundamentals.</p>
    <a href="/">Back to Home</a>
</body>
</html>`);
};
