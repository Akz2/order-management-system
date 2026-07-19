const mongoose = require('mongoose');

const schedulerLogSchema = new mongoose.Schema(
  {
    runAt: {
      type: Date,
      default: Date.now,
    },
    fromStatus: {
      type: String,
      enum: ['PLACED', 'PROCESSING', 'READY_TO_SHIP'],
      required: true,
    },
    toStatus: {
      type: String,
      enum: ['PROCESSING', 'READY_TO_SHIP'],
      required: true,
    },
    processedCount: {
      type: Number,
      required: true,
    },
    durationMs: {
      type: Number,
    },
    errors: [
      {
        type: String,
      },
    ],
  },
  {
    timestamps: true, 
  }
);

const SchedulerLog = mongoose.model('SchedulerLog', schedulerLogSchema);
module.exports = SchedulerLog;