const Order = require('../models/Order');
const SchedulerLog = require('../models/SchedulerLog');

async function runScheduler() {
  const start = Date.now();
  const now = new Date();
  const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000);

  const errors = [];

  try {
    const resultPlacedToProcessing = await Order.updateMany(
      {
        orderStatus: 'PLACED',
        createdAt: { $lt: tenMinutesAgo },
      },
      {
        $set: {
          orderStatus: 'PROCESSING',
          statusLastChangedAt: now,
        },
        $push: {
          statusHistory: {
            fromStatus: 'PLACED',
            toStatus: 'PROCESSING',
            changedAt: now,
            changedBy: 'scheduler',
          },
        },
      }
    );

    const duration = Date.now() - start;

    await SchedulerLog.create({
      runAt: now,
      fromStatus: 'PLACED',
      toStatus: 'PROCESSING',
      processedCount: resultPlacedToProcessing.modifiedCount || 0,
      durationMs: duration,
      errors,
    });
  } catch (err) {
    errors.push(err.message);

    const duration = Date.now() - start;

    await SchedulerLog.create({
      runAt: new Date(),
      fromStatus: 'PLACED',
      toStatus: 'PROCESSING',
      processedCount: 0,
      durationMs: duration,
      errors,
    });

    throw err;
  }
}