// Adds sample items the first time the app runs on an empty database,
// so the board never looks blank in a demo.

const Item = require("../models/Item");

const sampleItems = [
  {
    title: "Black wallet with college ID card",
    type: "Lost",
    category: "Wallet / ID",
    location: "Central Library, 2nd floor",
    contact: "98765 43210",
    description:
      "Black leather wallet. College ID and metro card inside. Please contact if found.",
    resolved: false,
  },
  {
    title: "Blue water bottle, 1 litre",
    type: "Found",
    category: "Bottle",
    location: "CSE Block, Room 304",
    contact: "Library help desk",
    description: "Found after the last lecture. Kept at the library help desk.",
    resolved: false,
  },
  {
    title: "Wireless earbuds case (white)",
    type: "Lost",
    category: "Electronics",
    location: "College canteen",
    contact: "91234 56789",
    description:
      "Only the charging case, earbuds are with me. Last seen near the canteen counter.",
    resolved: false,
  },
  {
    title: "Engineering drawing drafter",
    type: "Found",
    category: "Stationery",
    location: "Drawing Hall",
    contact: "Drawing Hall attendant",
    description:
      "Found on the last bench. Claim it from the attendant with your roll number.",
    resolved: true,
  },
];

async function seedIfEmpty() {
  const count = await Item.countDocuments();
  if (count === 0) {
    // Insert one by one (reverse order) so the board shows wallet first
    for (const item of [...sampleItems].reverse()) {
      await Item.create(item);
    }
    console.log("Sample items added to the database");
  }
}

module.exports = seedIfEmpty;
