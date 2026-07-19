// src/routes/orders.routes.js
const express = require('express');
const { createOrder, getOrders } = require('../controllers/orders.controller');

const router = express.Router();

router.post('/', createOrder);
router.get('/', getOrders);

module.exports = router;