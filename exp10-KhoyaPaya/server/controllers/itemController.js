// CRUD logic for lost/found items.

const mongoose = require("mongoose");
const Item = require("../models/Item");

function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

// READ all items (optional search / type / category filters)
async function getItems(req, res) {
  try {
    const { search = "", type = "", category = "" } = req.query;
    const filter = {};
    if (type) filter.type = type;
    if (category) filter.category = category;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { location: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
        { category: { $regex: search, $options: "i" } },
      ];
    }
    const items = await Item.find(filter).sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: "Could not load items" });
  }
}

// READ one item
async function getItem(req, res) {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: "Invalid item id" });
  }
  const item = await Item.findById(req.params.id);
  if (!item) return res.status(404).json({ message: "Item not found" });
  res.json(item);
}

// CREATE a new item
async function createItem(req, res) {
  try {
    const { title, type, category, location, contact, description } = req.body;
    if (!title || !type || !location || !contact) {
      return res
        .status(400)
        .json({ message: "Title, type, location and contact are required" });
    }
    const item = await Item.create({
      title,
      type,
      category: category || "Other",
      location,
      contact,
      description: description || "",
    });
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

// UPDATE an item
async function updateItem(req, res) {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: "Invalid item id" });
  }
  const item = await Item.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!item) return res.status(404).json({ message: "Item not found" });
  res.json(item);
}

// Mark returned / reopen
async function toggleResolve(req, res) {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: "Invalid item id" });
  }
  const item = await Item.findById(req.params.id);
  if (!item) return res.status(404).json({ message: "Item not found" });
  item.resolved = !item.resolved;
  await item.save();
  res.json(item);
}

// DELETE an item
async function deleteItem(req, res) {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: "Invalid item id" });
  }
  const item = await Item.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: "Item not found" });
  res.json({ message: "Item deleted" });
}

module.exports = {
  getItems,
  getItem,
  createItem,
  updateItem,
  toggleResolve,
  deleteItem,
};
