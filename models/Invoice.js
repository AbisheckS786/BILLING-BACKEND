const mongoose = require("mongoose");

const InvoiceSchema = new mongoose.Schema({
  items: [
    {
      item: String,
      quantity: Number,
      price: Number,
      total: Number
    }
  ],
  discount: { type: Number, default: 0 },
  finalPrice: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model("Invoice", InvoiceSchema);
