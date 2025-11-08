// server/models/MenuItem.js

const mongoose = require('mongoose');

const MenuItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  category: { // For Veg, Non-Veg, Junk Food
    type: String,
    required: true,
    enum: ['Veg', 'Non-Veg', 'Junk Food', 'Drinks'] // Limits category options
  }
});

module.exports = mongoose.model('MenuItem', MenuItemSchema);