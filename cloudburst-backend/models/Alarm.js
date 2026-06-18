const mongoose = require('mongoose');

const alarmSchema = new mongoose.Schema({
  locationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Location', required: true },
  status: { 
    type: String, 
    enum: ['Active', 'Inactive', 'Testing'],
    default: 'Inactive'
  },
  type: { 
    type: String, 
    enum: ['Siren', 'Voice', 'Emergency Bell'],
    default: 'Siren'
  },
  volume: { type: Number, default: 80 },
  activatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  activatedAt: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('Alarm', alarmSchema);
