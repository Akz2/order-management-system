// src/models/OrderStatusHistory.js
const mongoose = require('mongoose');

const orderStatusHistorySchema = new mongoose.Schema(
  {
    orderId: {
      type: String,
      required: true,
      index: true, // fast search by orderId
    },
    fromStatus: {
      type: String,
      required: true,
    },
    toStatus: {
      type: String,
      required: true,
    },
    changedAt: {
      type: Date,
      default: Date.now,
    },
    reason: {
      type: String, // e.g. "created", "manual", "scheduler"
    },
  },
  {
    timestamps: true, // adds createdAt, updatedAt for the history record itself
  }
);

const OrderStatusHistory = mongoose.model(
  'OrderStatusHistory',
  orderStatusHistorySchema
);

module.exports = OrderStatusHistory;