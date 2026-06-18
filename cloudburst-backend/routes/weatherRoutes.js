const express = require('express');
const router = express.Router();
const { getWeather, addWeather, updateWeather, deleteWeather } = require('../controllers/weatherController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.route('/')
  .get(getWeather)
  .post(protect, authorize('Admin', 'Weather Officer'), addWeather);

router.route('/:id')
  .put(protect, authorize('Admin'), updateWeather)
  .delete(protect, authorize('Admin'), deleteWeather);

module.exports = router;
