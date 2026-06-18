const mongoose = require('mongoose');

const predictionSchema = new mongoose.Schema({
  type: { 
    type: String, 
    enum: ['Rainfall', 'Thunderstorm', 'Cloudburst', 'Flood', 'Landslide'],
    required: true
  },
  probability: { type: Number, required: true }, // 0 to 100
  confidence: { type: Number, required: true }, // 0 to 100
  riskLevel: { 
    type: String, 
    enum: ['Safe', 'Low', 'Moderate', 'High', 'Extreme'],
    required: true
  },
  locationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Location', required: true },
  timestamp: { type: Date, default: Date.now },
  validUntil: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('Prediction', predictionSchema);
