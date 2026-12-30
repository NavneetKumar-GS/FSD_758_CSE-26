// Frontend JavaScript: sends requests to the Express.js backend
// using fetch() for GET, POST, PUT and DELETE operations.

const bookTableBody = document.getElementById("bookTableBody");
const bookForm = document.getElementById("bookForm");
const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const message = document.getElementById("message");

let editingId = null; // null = adding, otherwise updating this book ID

function escapeHtml(text) {
  return String(text ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// GET - Display all books
async function loadBooks() {
  const response = await fetch("/books");
  const books = await response.json();

  bookTableBody.innerHTML = "";
  books.forEach((book) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${book.id}</td>
      <td>${escapeHtml(book.title)}</td>
      <td>${escapeHtml(book.author)}</td>
      <td>${escapeHtml(book.genre)}</td>
      <td>${escapeHtml(book.year)}</td>
      <td>
        <button class="edit-btn" onclick="editBook(${book.id})">Edit</button>
        <button class="delete-btn" onclick="deleteBook(${book.id})">Delete</button>
      </td>
    `;
    bookTableBody.appendChild(row);
  });
}

// POST (add) or PUT (update) on form submit
bookForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const bookData = {
    title: document.getElementById("title").value.trim(),
    author: document.getElementById("author").value.trim(),
    genre: document.getElementById("genre").value.trim(),
    year: Number(document.getElementById("year").value) || "",
  };

  if (editingId === null) {
    await fetch("/books", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bookData),
    });
    message.textContent = "Book added successfully.";
  } else {
    await fetch(`/books/${editingId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bookData),
    });
    message.textContent = "Book updated successfully.";
  }

  resetForm();
  loadBooks();
});

// Fill the form with a book's details for editing
async function editBook(id) {
  const response = await fetch("/books");
  const books = await response.json();
  const book = books.find((b) => b.id === id);
  if (!book) return;

  editingId = id;
  document.getElementById("title").value = book.title;
  document.getElementById("author").value = book.author;
  document.getElementById("genre").value = book.genre || "";
  document.getElementById("year").value = book.year || "";
  formTitle.textContent = "Update Book Details";
  submitBtn.textContent = "Update Book";
  cancelBtn.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// DELETE - Delete a book
async function deleteBook(id) {
  if (!confirm("Are you sure you want to delete this book?")) return;
  await fetch(`/books/${id}`, { method: "DELETE" });
  message.textContent = "Book deleted successfully.";
  if (editingId === id) resetForm();
  loadBooks();
}

function resetForm() {
  editingId = null;
  bookForm.reset();
  formTitle.textContent = "Add a New Book";
  submitBtn.textContent = "Add Book";
  cancelBtn.classList.add("hidden");
}

cancelBtn.addEventListener("click", resetForm);

// Load books when the page opens
loadBooks();
