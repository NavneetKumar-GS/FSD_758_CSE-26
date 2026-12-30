// Experiment 9: REST API using Express and MongoDB
// POST   /students      - Add a new student
// GET    /students      - Retrieve all students
// PUT    /students/:id  - Update a student by ID
// DELETE /students/:id  - Delete a student

const express = require("express");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();
app.use(express.json()); // to read JSON from request body

const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });

let students; // students collection, set after connecting

// POST /students - Add a new student
app.post("/students", async (req, res) => {
  try {
    const { name, age, course } = req.body;
    const result = await students.insertOne({ name, age, course });
    res.status(201).json({ _id: result.insertedId, name, age, course });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /students - Retrieve all students
app.get("/students", async (req, res) => {
  try {
    const allStudents = await students.find().toArray();
    res.json(allStudents);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /students/:id - Update a student by ID
app.put("/students/:id", async (req, res) => {
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid student ID" });
    }
    const { name, age, course } = req.body;
    const result = await students.findOneAndUpdate(
      { _id: new ObjectId(req.params.id) },
      { $set: { name, age, course } },
      { returnDocument: "after" }
    );
    if (!result) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /students/:id - Delete a student
app.delete("/students/:id", async (req, res) => {
  try {
    if (!ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid student ID" });
    }
    const result = await students.deleteOne({ _id: new ObjectId(req.params.id) });
    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json({ message: "Student deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Connect to MongoDB first, then start the server
async function start() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");
    students = client.db("studentDB").collection("students");

    const PORT = 3000;
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}/`);
    });
  } catch (err) {
    console.error("Error:", err.message);
    console.error("Make sure MongoDB is running locally, or set MONGODB_URI.");
  }
}

start();
