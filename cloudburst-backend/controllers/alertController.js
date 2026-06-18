const Alert = require('../models/Alert');

// @desc    Get all active alerts
// @route   GET /api/alerts
// @access  Public
exports.getAlerts = async (req, res, next) => {
  try {
    const alerts = await Alert.find({ isActive: true }).populate('locationId', 'name district state').sort('-createdAt');
    res.json({ success: true, count: alerts.length, data: alerts });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new alert
// @route   POST /api/alerts
// @access  Private (Admin/System/Officer)
exports.createAlert = async (req, res, next) => {
  try {
    const alert = await Alert.create(req.body);
    
    // Emit real-time alert
    if (req.io) {
      req.io.emit('new_alert', alert);
    }

    res.status(201).json({ success: true, data: alert });
  } catch (error) {
    next(error);
  }
};
