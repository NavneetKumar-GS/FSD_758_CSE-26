// Experiment 5: Routes that handle GET, POST, PUT, DELETE in Node.js
// Plain Node.js http module (no Express), with a small in-memory list.

const http = require("http");

let students = [
  { id: 1, name: "Aarav", age: 20 },
  { id: 2, name: "Priya", age: 21 },
];

function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

function readBody(req, callback) {
  let body = "";
  req.on("data", (chunk) => (body += chunk));
  req.on("end", () => {
    try {
      callback(body ? JSON.parse(body) : {});
    } catch {
      callback({});
    }
  });
}

const server = http.createServer((req, res) => {
  const url = req.url;
  const method = req.method;

  // GET /students  -> list all students
  if (method === "GET" && url === "/students") {
    sendJSON(res, 200, students);
  }
  // POST /students -> add a new student
  else if (method === "POST" && url === "/students") {
    readBody(req, (data) => {
      const newStudent = { id: students.length + 1, name: data.name, age: data.age };
      students.push(newStudent);
      sendJSON(res, 201, newStudent);
    });
  }
  // PUT /students/1 -> update a student
  else if (method === "PUT" && url.startsWith("/students/")) {
    const id = Number(url.split("/")[2]);
    readBody(req, (data) => {
      const student = students.find((s) => s.id === id);
      if (!student) return sendJSON(res, 404, { message: "Student not found" });
      if (data.name) student.name = data.name;
      if (data.age) student.age = data.age;
      sendJSON(res, 200, student);
    });
  }
  // DELETE /students/1 -> delete a student
  else if (method === "DELETE" && url.startsWith("/students/")) {
    const id = Number(url.split("/")[2]);
    const index = students.findIndex((s) => s.id === id);
    if (index === -1) return sendJSON(res, 404, { message: "Student not found" });
    const deleted = students.splice(index, 1);
    sendJSON(res, 200, { message: "Student deleted", student: deleted[0] });
  }
  // Any other route
  else {
    sendJSON(res, 404, { message: "Route not found" });
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
  console.log("Try: GET, POST, PUT, DELETE on /students");
});
