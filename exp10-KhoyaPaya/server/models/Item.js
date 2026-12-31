// Mongoose schema for a lost/found item post.

const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    type: { type: String, required: true, enum: ["Lost", "Found"] },
    category: { type: String, default: "Other" },
    location: { type: String, required: true, trim: true },
    contact: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    resolved: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Item", itemSchema);
