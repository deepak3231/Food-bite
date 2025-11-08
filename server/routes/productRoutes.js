// server/routes/productRoutes.js

const express = require('express');
const Product = require('../models/product');
const seedData = require('../models/data/menudata');

const router = express.Router();

// Create product
router.post('/', async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// List products with filters: ?q=&category=&minPrice=&maxPrice=&available=true
router.get('/', async (req, res) => {
  const { q, category, minPrice, maxPrice, available } = req.query;
  const filter = {};
  if (q) filter.name = { $regex: q, $options: 'i' };
  if (category) filter.category = category;
  if (available !== undefined) filter.isAvailable = available === 'true';
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }
  const products = await Product.find(filter).sort({ createdAt: -1 });
  res.json(products);
});

// Get single product
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.sendStatus(404);
    res.json(product);
  } catch (e) {
    res.status(400).json({ error: 'Invalid id' });
  }
});

// Update product
router.put('/:id', async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!product) return res.sendStatus(404);
    res.json(product);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Delete product
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.sendStatus(404);
    res.sendStatus(204);
  } catch (e) {
    res.status(400).json({ error: 'Invalid id' });
  }
});

// Optional: Seed products from existing menudata (only if DB empty)
router.post('/seed', async (_req, res) => {
  try {
    const count = await Product.countDocuments();
    if (count > 0) return res.status(409).json({ message: 'Products already exist' });
    const docs = (seedData || []).map((x) => ({
      name: x.name,
      description: x.description,
      price: x.price,
      category: x.category,
      imageUrl: x.imagePath,
      isAvailable: x.isAvailable,
    }));
    const inserted = await Product.insertMany(docs);
    res.json({ inserted: inserted.length });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;
