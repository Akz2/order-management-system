require('dotenv').config();
const connectDB = require('./src/config/db');
const app = require('./src/app');
const startSchedulerCron = require('./src/cron/scheduler');

const PORT = process.env.PORT || 4000;

async function startServer() {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    startSchedulerCron(); 
  });
}

startServer();