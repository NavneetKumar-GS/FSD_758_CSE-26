// API routes for items: /api/items

const express = require("express");
const {
  getItems,
  getItem,
  createItem,
  updateItem,
  toggleResolve,
  deleteItem,
} = require("../controllers/itemController");

const router = express.Router();

router.get("/", getItems);
router.get("/:id", getItem);
router.post("/", createItem);
router.put("/:id", updateItem);
router.patch("/:id/resolve", toggleResolve);
router.delete("/:id", deleteItem);

module.exports = router;
