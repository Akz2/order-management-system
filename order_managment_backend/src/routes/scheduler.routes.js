const express = require('express');
const { runScheduler } = require('../controllers/scheduler.controller');

const router = express.Router();

router.post('/run', runScheduler);

module.exports = router;