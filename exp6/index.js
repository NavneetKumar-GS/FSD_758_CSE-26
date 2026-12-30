// Experiment 6: Simple Express.js server
// Serves an HTML file using the fs module.
// Routes: /, /about and /contact - each serves a separate HTML file.

const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();

function serveHTML(res, fileName) {
  const filePath = path.join(__dirname, "public", fileName);
  fs.readFile(filePath, "utf8", (err, data) => {
    if (err) {
      res.status(500).send("Error loading page");
      return;
    }
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(data);
  });
}

app.get("/", (req, res) => serveHTML(res, "home.html"));
app.get("/about", (req, res) => serveHTML(res, "about.html"));
app.get("/contact", (req, res) => serveHTML(res, "contact.html"));

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});
