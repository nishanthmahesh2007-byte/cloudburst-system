const mongoose = require('mongoose');

const weatherSchema = new mongoose.Schema({
  temperature: { type: Number, required: true },
  humidity: { type: Number, required: true },
  rainfall: { type: Number, required: true }, // mm/h
  pressure: { type: Number, required: true }, // hPa
  windSpeed: { type: Number, required: true }, // km/h
  cloudDensity: { type: Number }, // percentage
  visibility: { type: Number }, // km
  uvIndex: { type: Number },
  airQuality: { type: Number }, // AQI
  locationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Location', required: true },
  timestamp: { type: Date, default: Date.now },
}, { timestamps: true });

module.exports = mongoose.model('Weather', weatherSchema);
