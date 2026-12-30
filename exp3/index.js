// Experiment 3: Basic HTTP server using http.createServer()
// Responds with "Hello World" along with headers and status code.

const http = require("http");

const server = http.createServer((req, res) => {
  // Set status code and response headers
  res.writeHead(200, { "Content-Type": "text/plain" });

  // Send the response body
  res.end("Hello World");
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});
