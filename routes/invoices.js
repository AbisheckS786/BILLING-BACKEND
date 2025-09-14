const express = require("express");
const router = express.Router();
const Invoice = require("../models/Invoice");

// Create invoice
router.post("/", async (req, res) => {
  try {
    const { items, discount, finalPrice } = req.body;
    const invoice = new Invoice({ items, discount, finalPrice });
    await invoice.save();
    res.status(201).json(invoice);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all invoices
router.get("/", async (req, res) => {
  try {
    const invoices = await Invoice.find();
    res.json(invoices);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
