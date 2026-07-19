// src/controllers/scheduler.controller.js
const Order = require('../models/Order');
const OrderStatusHistory = require('../models/OrderStatusHistory');
const SchedulerLog = require('../models/SchedulerLog');
const { STATUS, TRANSITIONS } = require('../utils/orderStatusFlow');

// POST /api/scheduler/run
async function runScheduler(req, res) {
  // 1) Protect with secret header
  const headerKey = req.headers['x-scheduler-key'];
  if (!headerKey || headerKey !== process.env.SCHEDULER_SECRET) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  const now = new Date();

  let totalChecked = 0;
  let updatedCount = 0;
  const details = [];

  try {
    // 2) Calculate time thresholds
    const placedTimeout = new Date(
      now.getTime() - TRANSITIONS.PLACED.minutes * 60 * 1000
    );
    const processingTimeout = new Date(
      now.getTime() - TRANSITIONS.PROCESSING.minutes * 60 * 1000
    );

    // 3) Find candidate orders to update
    const candidates = await Order.find({
      $or: [
        {
          orderStatus: STATUS.PLACED,
          statusLastChangedAt: { $lt: placedTimeout },
        },
        {
          orderStatus: STATUS.PROCESSING,
          statusLastChangedAt: { $lt: processingTimeout },
        },
      ],
    });

    totalChecked = candidates.length;

    // 4) Loop over candidates and update statuses
    for (const order of candidates) {
      let nextStatus = null;

      if (
        order.orderStatus === STATUS.PLACED &&
        order.statusLastChangedAt < placedTimeout
      ) {
        nextStatus = STATUS.PROCESSING;
      } else if (
        order.orderStatus === STATUS.PROCESSING &&
        order.statusLastChangedAt < processingTimeout
      ) {
        nextStatus = STATUS.READY_TO_SHIP;
      }

      if (!nextStatus) {
        continue;
      }

      const fromStatus = order.orderStatus;
      order.orderStatus = nextStatus;
      order.statusLastChangedAt = now;

      await order.save();

      // 5) Save status history
      await OrderStatusHistory.create({
        orderId: order.orderId,
        fromStatus,
        toStatus: nextStatus,
        reason: 'scheduler',
      });

      updatedCount++;
      details.push(`${order.orderId}: ${fromStatus} -> ${nextStatus}`);
    }

    // 6) Save scheduler log (success)
    await SchedulerLog.create({
      runAt: now,
      totalOrdersChecked: totalChecked,
      ordersUpdated: updatedCount,
      details,
      success: true,
    });

    // 7) Return response
    return res.json({
      message: 'Scheduler run complete',
      totalOrdersChecked: totalChecked,
      ordersUpdated: updatedCount,
    });
  } catch (err) {
    console.error('runScheduler error:', err);

    // 8) Save scheduler log (failure)
    await SchedulerLog.create({
      runAt: now,
      totalOrdersChecked: totalChecked,
      ordersUpdated: updatedCount,
      success: false,
      errorMessage: err.message,
    });

    return res.status(500).json({ message: 'Scheduler error' });
  }
}

module.exports = {
  runScheduler,
};