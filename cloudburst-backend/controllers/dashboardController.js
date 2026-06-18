const Weather = require('../models/Weather');
const Prediction = require('../models/Prediction');
const Alert = require('../models/Alert');
const User = require('../models/User');

// @desc    Get dashboard summary statistics
// @route   GET /api/dashboard
// @access  Protected
exports.getDashboardSummary = async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments();
    const activeAlerts = await Alert.countDocuments({ isActive: true });
    const recentPredictions = await Prediction.countDocuments({ timestamp: { $gte: new Date(Date.now() - 24*60*60*1000) } });
    
    // Get latest weather from different locations
    const latestWeather = await Weather.find().sort('-timestamp').limit(5).populate('locationId', 'name district');

    res.json({
      success: true,
      data: {
        stats: {
          totalUsers,
          activeAlerts,
          recentPredictions,
          sensorStatus: '98% Online' // Mocked value
        },
        latestWeather
      }
    });
  } catch (error) {
    next(error);
  }
};
