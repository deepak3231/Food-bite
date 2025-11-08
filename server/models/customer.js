// server/models/customer.js

const mongoose = require('mongoose');

const CustomerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, unique: true, index: true },
    phone: { type: String },
    address: { type: String }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Customer', CustomerSchema);
