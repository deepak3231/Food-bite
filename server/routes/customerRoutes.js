// server/routes/customerRoutes.js

const express = require('express');
const Customer = require('../models/customer');

const router = express.Router();

// Create customer
router.post('/', async (req, res) => {
  try {
    const customer = await Customer.create(req.body);
    res.status(201).json(customer);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// List customers with optional search ?q=
router.get('/', async (req, res) => {
  const { q } = req.query;
  const filter = q
    ? { $or: [{ name: { $regex: q, $options: 'i' } }, { email: { $regex: q, $options: 'i' } }] }
    : {};
  const customers = await Customer.find(filter).sort({ createdAt: -1 });
  res.json(customers);
});

// Get single customer
router.get('/:id', async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) return res.sendStatus(404);
    res.json(customer);
  } catch (e) {
    res.status(400).json({ error: 'Invalid id' });
  }
});

// Update customer
router.put('/:id', async (req, res) => {
  try {
    const customer = await Customer.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!customer) return res.sendStatus(404);
    res.json(customer);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Delete customer
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Customer.findByIdAndDelete(req.params.id);
    if (!deleted) return res.sendStatus(404);
    res.sendStatus(204);
  } catch (e) {
    res.status(400).json({ error: 'Invalid id' });
  }
});

module.exports = router;
