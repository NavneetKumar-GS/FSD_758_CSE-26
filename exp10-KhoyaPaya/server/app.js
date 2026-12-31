// Express app: API routes + serving the built React frontend.
// Used by server.js locally and by api/index.js on Vercel.

require("dotenv").config();
const express = require("express");
const path = require("path");
const fs = require("fs");
const connectDB = require("./config/db");
const seedIfEmpty = require("./config/seed");
const itemRoutes = require("./routes/itemRoutes");

const app = express();
app.use(express.json());

// Connect to MongoDB (and add sample data once) before API requests
app.use("/api", async (req, res, next) => {
  try {
    await connectDB();
    await seedIfEmpty();
    next();
  } catch (err) {
    res.status(500).json({ message: "Database connection failed" });
  }
});

app.use("/api/items", itemRoutes);
app.use("/items", itemRoutes); // safety net if the /api prefix is stripped

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

// Serve the React build when it exists (local production run)
const clientDist = path.join(__dirname, "..", "client", "dist");
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
}

module.exports = app;
