// src/models/SchedulerLog.js
const mongoose = require('mongoose');

const schedulerLogSchema = new mongoose.Schema(
  {
    runAt: {
      type: Date,
      default: Date.now,
    },
    totalOrdersChecked: {
      type: Number,
      default: 0,
    },
    ordersUpdated: {
      type: Number,
      default: 0,
    },
    details: {
      type: [String], // e.g. ["ORD-1: PLACED -> PROCESSING"]
      default: [],
    },
    success: {
      type: Boolean,
      default: true,
    },
    errorMessage: {
      type: String,
    },
  },
  {
    timestamps: true, // createdAt, updatedAt for the log
  }
);

const SchedulerLog = mongoose.model('SchedulerLog', schedulerLogSchema);

module.exports = SchedulerLog;