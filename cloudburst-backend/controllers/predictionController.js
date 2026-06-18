const Prediction = require('../models/Prediction');

// @desc    Get all predictions
// @route   GET /api/predictions
// @access  Public/Protected
exports.getPredictions = async (req, res, next) => {
  try {
    const predictions = await Prediction.find().populate('locationId', 'name district state').sort('-timestamp').limit(50);
    res.json({ success: true, count: predictions.length, data: predictions });
  } catch (error) {
    next(error);
  }
};

// @desc    Add new prediction (from ML engine)
// @route   POST /api/predictions
// @access  Private (System/Admin)
exports.addPrediction = async (req, res, next) => {
  try {
    const prediction = await Prediction.create(req.body);
    
    // Emit real-time prediction update
    if (req.io) {
      req.io.emit('prediction_update', prediction);
    }

    res.status(201).json({ success: true, data: prediction });
  } catch (error) {
    next(error);
  }
};
