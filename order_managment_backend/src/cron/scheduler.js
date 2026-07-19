// src/cron/scheduler.js
const cron = require('node-cron');
const axios = require('axios');

const SCHEDULER_URL =
  process.env.SCHEDULER_URL || 'http://localhost:4000/api/scheduler/run';
const SCHEDULER_SECRET = process.env.SCHEDULER_SECRET;

function startSchedulerCron() {
  // Runs at every 5th minute: 0, 5, 10, 15 ...
  cron.schedule('*/5 * * * *', async () => {
    console.log('⏰ Running scheduler cron job...');

    try {
      const response = await axios.post(
        SCHEDULER_URL,
        {},
        {
          headers: {
            'x-scheduler-key': SCHEDULER_SECRET,
          },
        }
      );

      console.log('✅ Scheduler cron run successful:', response.data);
    } catch (err) {
      console.error('❌ Scheduler cron run failed:', err.message);
    }
  });

  console.log('🕒 Scheduler cron job scheduled to run every 5 minutes');
}

module.exports = startSchedulerCron;