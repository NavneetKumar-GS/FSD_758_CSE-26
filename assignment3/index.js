// Assignment 3: Static File & Custom Header Server in Node.js
// Built-in http module with http.createServer().
// Serves plain text, HTML and JSON responses with proper HTTP
// status codes and custom headers.

const http = require("http");

const PORT = 3000;

const server = http.createServer((req, res) => {
  const url = req.url;
  const method = req.method;

  // GET / - plain text greeting with 200 status code
  if (method === "GET" && url === "/") {
    res.writeHead(200, {
      "Content-Type": "text/plain",
      "Cache-Control": "no-cache",
      "X-Custom-Header": "Hello from Node.js server",
    });
    res.end("Hello! Welcome to the Node.js HTTP server.");
  }
  // GET /about - simple HTML page with custom headers
  else if (method === "GET" && url === "/about") {
    res.writeHead(200, {
      "Content-Type": "text/html",
      "Cache-Control": "no-cache",
      "X-Custom-Header": "About Page",
      "X-Server-Name": "Node.js HTTP Server",
    });
    res.end(`
      <!DOCTYPE html>
      <html>
      <head><title>About</title></head>
      <body>
        <h1>About This Server</h1>
        <p>This page is served by a Node.js server built with the
        built-in http module and http.createServer().</p>
      </body>
      </html>
    `);
  }
  // GET /info - server & request metadata in JSON
  else if (method === "GET" && url === "/info") {
    const info = {
      server: "Node.js HTTP Server",
      port: PORT,
      nodeVersion: process.version,
      method: req.method,
      url: req.url,
      headers: req.headers,
      timestamp: new Date().toISOString(),
    };
    res.writeHead(200, {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
      "X-Custom-Header": "Server Info",
    });
    res.end(JSON.stringify(info, null, 2));
  }
  // ANY other route - 404 Not Found with error message
  else {
    res.writeHead(404, {
      "Content-Type": "text/plain",
      "Cache-Control": "no-cache",
      "X-Custom-Header": "Not Found",
    });
    res.end(`404 Not Found: The route ${method} ${url} does not exist.`);
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
  console.log(`Listening on port ${PORT}`);
});
