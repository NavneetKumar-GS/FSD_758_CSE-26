const express = require("express");
const router = express.Router();
const {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");

// Routes for /students
router.post("/", createStudent); // Add a new student
router.get("/", getStudents); // Get all students (?minAge=20)
router.get("/:id", getStudentById); // Fetch a student by ID
router.put("/:id", updateStudent); // Update a student
router.delete("/:id", deleteStudent); // Delete a student

module.exports = router;
