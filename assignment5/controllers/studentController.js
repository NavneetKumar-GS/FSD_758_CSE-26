const mongoose = require("mongoose");
const Student = require("../models/Student");

// POST /students - Add a new student record (201 Created)
const createStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (err) {
    // Duplicate email
    if (err.code === 11000) {
      return res
        .status(400)
        .json({ message: "A student with this email already exists" });
    }
    // Validation errors (required fields, age below 18, etc.)
    res.status(400).json({ message: err.message });
  }
};

// GET /students - Get all students (optional query ?minAge=20)
const getStudents = async (req, res) => {
  try {
    const filter = {};
    if (req.query.minAge) {
      filter.age = { $gte: Number(req.query.minAge) };
    }
    const students = await Student.find(filter);
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /students/:id - Fetch a student by ID (404 if not found)
const getStudentById = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid student ID" });
    }
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /students/:id - Update a student's age or details (using $set)
const updateStudent = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid student ID" });
    }
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json(student);
  } catch (err) {
    if (err.code === 11000) {
      return res
        .status(400)
        .json({ message: "A student with this email already exists" });
    }
    res.status(400).json({ message: err.message });
  }
};

// DELETE /students/:id - Delete a student from the database
const deleteStudent = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid student ID" });
    }
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json({ message: "Student deleted successfully", student });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
};
