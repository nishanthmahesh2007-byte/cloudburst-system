const Location = require('../models/Location');

// @desc    Get all monitored locations
// @route   GET /api/location
// @access  Public
exports.getLocations = async (req, res, next) => {
  try {
    const locations = await Location.find();
    res.json({ success: true, count: locations.length, data: locations });
  } catch (error) {
    next(error);
  }
};

// @desc    Add a new location to monitor
// @route   POST /api/location
// @access  Private (Admin)
exports.addLocation = async (req, res, next) => {
  try {
    const location = await Location.create(req.body);
    res.status(201).json({ success: true, data: location });
  } catch (error) {
    next(error);
  }
};

// @desc    Update location risk level
// @route   PUT /api/location/:id/risk
// @access  Private (System/Admin)
exports.updateLocationRisk = async (req, res, next) => {
  try {
    const location = await Location.findByIdAndUpdate(req.params.id, { currentRisk: req.body.currentRisk }, { new: true });
    if (!location) return res.status(404).json({ success: false, message: 'Location not found' });
    
    // Broadcast location risk update
    if (req.io) {
      req.io.emit('location_risk_update', location);
    }
    
    res.json({ success: true, data: location });
  } catch (error) {
    next(error);
  }
};
