// server/routes/orderRoutes.js

const express = require('express');
const Order = require('../models/order');

const router = express.Router();

// Create order
router.post('/', async (req, res) => {
  try {
    const order = await Order.create(req.body);
    res.status(201).json(order);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// List all orders with optional filters
router.get('/', async (req, res) => {
  try {
    const { status, customerPhone } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (customerPhone) filter.customerPhone = customerPhone;
    
    const orders = await Order.find(filter).sort({ orderDate: -1 });
    res.json(orders);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Get single order
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.sendStatus(404);
    res.json(order);
  } catch (e) {
    res.status(400).json({ error: 'Invalid id' });
  }
});

// Update order status
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!order) return res.sendStatus(404);
    res.json(order);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// Delete order
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Order.findByIdAndDelete(req.params.id);
    if (!deleted) return res.sendStatus(404);
    res.sendStatus(204);
  } catch (e) {
    res.status(400).json({ error: 'Invalid id' });
  }
});

module.exports = router;
