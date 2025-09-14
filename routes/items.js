const express = require("express");
const router = express.Router();
const Item = require("../models/Item");

// Create (add new item)
router.post("/", async (req, res) => {
  try {
    const { item, quantity, price, total } = req.body;
    const newItem = new Item({ item, quantity, price, total });
    await newItem.save();
    res.status(201).json(newItem);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Read (get all items)
router.get("/", async (req, res) => {
  try {
    const items = await Item.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete (remove item by ID)
router.delete("/:id", async (req, res) => {
  try {
    await Item.findByIdAndDelete(req.params.id);
    res.json({ message: "Item deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
