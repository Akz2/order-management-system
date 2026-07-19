// src/app.js
const express = require('express');
const cors = require('cors');

const ordersRoutes = require('./routes/orders.routes');
const schedulerRoutes = require('./routes/scheduler.routes');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json()); // JSON body parse

// Routes
app.use('/api/orders', ordersRoutes);
app.use('/api/scheduler', schedulerRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

module.exports = app;