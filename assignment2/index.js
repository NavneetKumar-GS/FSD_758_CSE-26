// Assignment 2: Library Management System
// HTML, CSS, JavaScript frontend + Node.js and Express.js backend.
// All book operations are performed through the web page.

const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public"))); // serves index.html

// Sample book data (in-memory)
let books = [
  { id: 1, title: "The Alchemist", author: "Paulo Coelho", genre: "Fiction", year: 1988 },
  { id: 2, title: "Atomic Habits", author: "James Clear", genre: "Self-Help", year: 2018 },
  { id: 3, title: "Clean Code", author: "Robert C. Martin", genre: "Programming", year: 2008 },
];
let nextId = 4;

// GET /books - Display all books
app.get("/books", (req, res) => {
  res.json(books);
});

// POST /books - Add a new book
app.post("/books", (req, res) => {
  const { title, author, genre, year } = req.body;
  if (!title || !author) {
    return res.status(400).json({ message: "Title and author are required" });
  }
  const newBook = { id: nextId++, title, author, genre, year };
  books.push(newBook);
  res.status(201).json(newBook);
});

// PUT /books/:id - Update book details
app.put("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);
  if (!book) {
    return res.status(404).json({ message: `Book with ID ${id} not found` });
  }
  const { title, author, genre, year } = req.body;
  if (title !== undefined) book.title = title;
  if (author !== undefined) book.author = author;
  if (genre !== undefined) book.genre = genre;
  if (year !== undefined) book.year = year;
  res.json(book);
});

// DELETE /books/:id - Delete a book
app.delete("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);
  if (index === -1) {
    return res.status(404).json({ message: `Book with ID ${id} not found` });
  }
  books.splice(index, 1);
  res.json({ message: "Book deleted successfully" });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});
