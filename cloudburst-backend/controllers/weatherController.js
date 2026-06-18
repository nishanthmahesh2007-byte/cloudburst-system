const Weather = require('../models/Weather');
const Location = require('../models/Location');

// @desc    Get all weather data
// @route   GET /api/weather
// @access  Public/Protected
exports.getWeather = async (req, res, next) => {
  try {
    const weatherData = await Weather.find().populate('locationId', 'name district state').sort('-timestamp').limit(100);
    res.json({ success: true, count: weatherData.length, data: weatherData });
  } catch (error) {
    next(error);
  }
};

// @desc    Add new weather telemetry
// @route   POST /api/weather
// @access  Private (Sensors/Admin)
exports.addWeather = async (req, res, next) => {
  try {
    const weather = await Weather.create(req.body);
    
    // Emit real-time update
    if (req.io) {
      req.io.emit('weather_update', weather);
      req.io.to(weather.locationId.toString()).emit('local_weather_update', weather);
    }

    res.status(201).json({ success: true, data: weather });
  } catch (error) {
    next(error);
  }
};

// @desc    Update weather data
// @route   PUT /api/weather/:id
// @access  Private (Admin)
exports.updateWeather = async (req, res, next) => {
  try {
    const weather = await Weather.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!weather) return res.status(404).json({ success: false, message: 'Weather data not found' });
    res.json({ success: true, data: weather });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete weather data
// @route   DELETE /api/weather/:id
// @access  Private (Admin)
exports.deleteWeather = async (req, res, next) => {
  try {
    const weather = await Weather.findByIdAndDelete(req.params.id);
    if (!weather) return res.status(404).json({ success: false, message: 'Weather data not found' });
    res.json({ success: true, data: {} });
  } catch (error) {
    next(error);
  }
};
