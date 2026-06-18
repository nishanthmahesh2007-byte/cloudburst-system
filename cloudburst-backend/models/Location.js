const mongoose = require('mongoose');

const locationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  latitude: { type: Number, required: true },
  longitude: { type: Number, required: true },
  village: { type: String },
  taluk: { type: String },
  district: { type: String, required: true },
  state: { type: String, required: true },
  country: { type: String, default: 'India' },
  currentRisk: { 
    type: String, 
    enum: ['Safe', 'Low', 'Moderate', 'High', 'Extreme'],
    default: 'Safe'
  }
}, { timestamps: true });

module.exports = mongoose.model('Location', locationSchema);
