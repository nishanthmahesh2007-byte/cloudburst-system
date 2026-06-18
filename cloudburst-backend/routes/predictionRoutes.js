const express = require('express');
const router = express.Router();
const { getPredictions, addPrediction } = require('../controllers/predictionController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.route('/')
  .get(getPredictions)
  .post(protect, authorize('Admin', 'System'), addPrediction);

module.exports = router;
