// src/utils/orderStatusFlow.js
module.exports = {
  STATUS: {
    PLACED: 'PLACED',
    PROCESSING: 'PROCESSING',
    READY_TO_SHIP: 'READY_TO_SHIP',
  },
  TRANSITIONS: {
    PLACED: { next: 'PROCESSING', minutes: 10 },
    PROCESSING: { next: 'READY_TO_SHIP', minutes: 20 },
  },
};