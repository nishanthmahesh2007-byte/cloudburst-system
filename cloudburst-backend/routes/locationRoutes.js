const express = require('express');
const router = express.Router();
const { getLocations, addLocation, updateLocationRisk } = require('../controllers/locationController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.route('/')
  .get(getLocations)
  .post(protect, authorize('Admin'), addLocation);

router.route('/:id/risk')
  .put(protect, authorize('Admin', 'System'), updateLocationRisk);

module.exports = router;
