// KhoyaPaya - College Lost and Found Board
// Simple Express CRUD API with in-memory data (no database setup needed).

const express = require("express");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// In-memory data store with a few sample items
let nextId = 5;
let items = [
  {
    id: 1,
    title: "Black wallet with college ID card",
    type: "Lost",
    category: "Wallet / ID",
    location: "Central Library, 2nd floor",
    contact: "98765 43210",
    description: "Black leather wallet. College ID and metro card inside. Please contact if found.",
    resolved: false,
  },
  {
    id: 2,
    title: "Blue water bottle, 1 litre",
    type: "Found",
    category: "Bottle",
    location: "CSE Block, Room 304",
    contact: "Library help desk",
    description: "Found after the last lecture. Kept at the library help desk.",
    resolved: false,
  },
  {
    id: 3,
    title: "Wireless earbuds case (white)",
    type: "Lost",
    category: "Electronics",
    location: "College canteen",
    contact: "91234 56789",
    description: "Only the charging case, earbuds are with me. Last seen near the canteen counter.",
    resolved: false,
  },
  {
    id: 4,
    title: "Engineering drawing drafter",
    type: "Found",
    category: "Stationery",
    location: "Drawing Hall",
    contact: "Drawing Hall attendant",
    description: "Found on the last bench. Claim it from the attendant with your roll number.",
    resolved: true,
  },
];

function findItem(id) {
  return items.find((item) => item.id === Number(id));
}

// READ all items (with optional search / type / category filters)
app.get("/api/items", (req, res) => {
  const { search = "", type = "", category = "" } = req.query;
  let result = items;
  if (type) result = result.filter((i) => i.type === type);
  if (category) result = result.filter((i) => i.category === category);
  if (search) {
    const q = search.toLowerCase();
    result = result.filter((i) =>
      [i.title, i.location, i.description, i.category]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }
  res.json(result);
});

// READ one item
app.get("/api/items/:id", (req, res) => {
  const item = findItem(req.params.id);
  if (!item) return res.status(404).json({ message: "Item not found" });
  res.json(item);
});

// CREATE a new item
app.post("/api/items", (req, res) => {
  const { title, type, category, location, contact, description } = req.body;
  if (!title || !type || !location || !contact) {
    return res
      .status(400)
      .json({ message: "Title, type, location and contact are required" });
  }
  const item = {
    id: nextId++,
    title,
    type,
    category: category || "Other",
    location,
    contact,
    description: description || "",
    resolved: false,
  };
  items.unshift(item);
  res.status(201).json(item);
});

// UPDATE an item
app.put("/api/items/:id", (req, res) => {
  const item = findItem(req.params.id);
  if (!item) return res.status(404).json({ message: "Item not found" });
  const { title, type, category, location, contact, description } = req.body;
  if (title) item.title = title;
  if (type) item.type = type;
  if (category) item.category = category;
  if (location) item.location = location;
  if (contact) item.contact = contact;
  if (description !== undefined) item.description = description;
  res.json(item);
});

// Mark resolved / reopen (extra feature)
app.patch("/api/items/:id/resolve", (req, res) => {
  const item = findItem(req.params.id);
  if (!item) return res.status(404).json({ message: "Item not found" });
  item.resolved = !item.resolved;
  res.json(item);
});

// DELETE an item
app.delete("/api/items/:id", (req, res) => {
  const item = findItem(req.params.id);
  if (!item) return res.status(404).json({ message: "Item not found" });
  items = items.filter((i) => i.id !== item.id);
  res.json({ message: "Item deleted" });
});

module.exports = app;
