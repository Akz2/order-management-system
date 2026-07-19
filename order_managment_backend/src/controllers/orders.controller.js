// src/controllers/orders.controller.js
const Order = require('../models/Order');

// POST /api/orders
async function createOrder(req, res) {
  try {
    const { customerName, phone, productName, amount, paymentStatus } = req.body;

    // Simple validation
    if (!customerName || !phone || !productName || amount == null) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Generate orderId (simple way for now)
    const orderId = 'ORD-' + Date.now();

    // Basic duplicate check in last 1 minute
    const oneMinuteAgo = new Date(Date.now() - 60 * 1000);
    const duplicate = await Order.findOne({
      customerName,
      phone,
      productName,
      amount,
      createdAt: { $gt: oneMinuteAgo },
    });

    if (duplicate) {
      return res.status(409).json({ message: 'Duplicate order detected' });
    }

    const order = await Order.create({
      orderId,
      customerName,
      phone,
      productName,
      amount,
      paymentStatus: paymentStatus || 'PENDING',
      orderStatus: 'PLACED',
      statusLastChangedAt: new Date(),
    });


    return res.status(201).json(order);
  } catch (err) {
    console.error('createOrder error:', err);
    res.status(500).json({ message: 'Server error' });
  }

  const order = await Order.create({
  orderId,
  customerName,
  phone,
  productName,
  amount,
  paymentStatus: paymentStatus || 'PENDING',
  orderStatus: 'PLACED',
  statusLastChangedAt: new Date(),
});

// Add initial history: NONE -> PLACED
    await OrderStatusHistory.create({
    orderId,
    fromStatus: 'NONE',
    toStatus: 'PLACED',
    reason: 'created',
    });
}

// GET /api/orders
async function getOrders(req, res) {
  try {
    const { status, page = 1, limit = 10, search } = req.query;

    const query = {};

    if (status) {
      query.orderStatus = status;
    }

    if (search) {
      query.$or = [
        { orderId: { $regex: search, $options: 'i' } },
        { customerName: { $regex: search, $options: 'i' } },
      ];
    }

    const pageNumber = Number(page) || 1;
    const limitNumber = Number(limit) || 10;
    const skip = (pageNumber - 1) * limitNumber;

    const [orders, total] = await Promise.all([
      Order.find(query).sort({ createdAt: -1 }).skip(skip).limit(limitNumber),
      Order.countDocuments(query),
    ]);

    res.json({
      data: orders,
      pagination: {
        page: pageNumber,
        limit: limitNumber,
        total,
      },
    });
  } catch (err) {
    console.error('getOrders error:', err);
    res.status(500).json({ message: 'Server error' });
  }
}

module.exports = {
  createOrder,
  getOrders,
};