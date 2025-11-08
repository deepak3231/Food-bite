// server/models/product.js

const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, index: true },
    description: { type: String },
    price: { type: Number, required: true, min: 0 },
    category: { type: String },
    imageUrl: { type: String },
    isAvailable: { type: Boolean, default: true },
    stock: { type: Number, default: 0, min: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', ProductSchema);
