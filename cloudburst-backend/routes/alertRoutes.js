const express = require('express');
const router = express.Router();
const { getAlerts, createAlert } = require('../controllers/alertController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.route('/')
  .get(getAlerts)
  .post(protect, authorize('Admin', 'Weather Officer', 'Disaster Management Officer'), createAlert);

module.exports = router;
