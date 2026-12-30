// Assignment 1: Product Management REST API
// Node.js + Express.js with full CRUD functionality.
// Product fields: id, name, category, price, quantity

const express = require("express");
const app = express();

app.use(express.json()); // for JSON data in req.body

// Sample product data (in-memory)
let products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 55000, quantity: 10 },
  { id: 2, name: "Smartphone", category: "Electronics", price: 20000, quantity: 25 },
  { id: 3, name: "T-Shirt", category: "Clothing", price: 799, quantity: 100 },
  { id: 4, name: "Jeans", category: "Clothing", price: 1499, quantity: 60 },
  { id: 5, name: "Notebook", category: "Stationery", price: 120, quantity: 200 },
];
let nextId = 6;

// GET /products - Display all products
app.get("/products", (req, res) => {
  res.json(products);
});

// GET /products/category/:category - Filter products by category
// (defined before /products/:id so "category" is not treated as an ID)
app.get("/products/category/:category", (req, res) => {
  const category = req.params.category;
  const filtered = products.filter(
    (p) => p.category.toLowerCase() === category.toLowerCase()
  );
  if (filtered.length === 0) {
    return res
      .status(404)
      .json({ message: `No products found in category '${category}'` });
  }
  res.json(filtered);
});

// GET /products/:id - Display a particular product
app.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);
  if (!product) {
    return res
      .status(404)
      .json({ message: `Product with ID ${req.params.id} not found` });
  }
  res.json(product);
});

// POST /products - Add a new product
app.post("/products", (req, res) => {
  const { name, category, price, quantity } = req.body;
  if (!name || !category || price === undefined || quantity === undefined) {
    return res.status(400).json({
      message: "Please provide name, category, price and quantity",
    });
  }
  const newProduct = { id: nextId++, name, category, price, quantity };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// PUT /products/:id - Update an existing product
app.put("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);
  if (!product) {
    return res
      .status(404)
      .json({ message: `Product with ID ${req.params.id} not found` });
  }
  const { name, category, price, quantity } = req.body;
  if (name !== undefined) product.name = name;
  if (category !== undefined) product.category = category;
  if (price !== undefined) product.price = price;
  if (quantity !== undefined) product.quantity = quantity;
  res.json(product);
});

// DELETE /products/:id - Delete a product
app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) {
    return res
      .status(404)
      .json({ message: `Product with ID ${req.params.id} not found` });
  }
  const deleted = products.splice(index, 1);
  res.json({ message: "Product deleted successfully", product: deleted[0] });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});
