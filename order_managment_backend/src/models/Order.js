// src/models/Order.js
const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    orderId: { type: String, unique: true, required: true },
    customerName: { type: String, required: true },
    phone: { type: String, required: true },
    productName: { type: String, required: true },
    amount: { type: Number, required: true },
    paymentStatus: {
      type: String,
      enum: ['PENDING', 'PAID', 'FAILED'],
      default: 'PENDING',
    },
    orderStatus: {
      type: String,
      enum: ['PLACED', 'PROCESSING', 'READY_TO_SHIP', 'COMPLETED', 'CANCELLED'],
      default: 'PLACED',
    },
    statusLastChangedAt: {
      type: Date,
      default: Date.now,
    },
    statusHistory: [
        {
          fromStatus: {
            type: String,
            enum: ['PLACED', 'PROCESSING', 'READY_TO_SHIP', 'COMPLETED', 'CANCELLED'],
          },
          toStatus: {
            type: String,
            enum: ['PLACED', 'PROCESSING', 'READY_TO_SHIP', 'COMPLETED', 'CANCELLED'],
          },
          changedAt: {
            type: Date,
            default: Date.now,
          },
          changedBy: {
            type: String, // 'scheduler' | 'manual' | 'admin', etc.
            default: 'scheduler',
          },
        },
      ],
    },
  {
    timestamps: true, // adds createdAt, updatedAt
  }
);

const Order = mongoose.model('Order', orderSchema);

module.exports = Order;