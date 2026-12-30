// Assignment 5: Student Records REST API with MongoDB
// Node.js, Express.js and MongoDB (Mongoose) with CRUD operations.

require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");
const Student = require("./models/Student");

const app = express();

app.use(express.json()); // request body parsing

app.get("/", (req, res) => {
  res.json({ message: "Student Records REST API is running" });
});

// Student routes
app.use("/students", studentRoutes);

const PORT = process.env.PORT || 3000;

// Connect to MongoDB, make sure indexes (unique email) are ready,
// then start listening
const startServer = async () => {
  await connectDB();
  await Student.init();
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
  });
};

startServer();
