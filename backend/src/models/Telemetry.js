const mongoose = require('mongoose');

const telemetrySchema = new mongoose.Schema({
  temperature: { type: Number, required: true },
  humidity: { type: Number, required: true },
  windSpeed: { type: Number, required: true },
  weatherCondition: { type: String, required: true },
  city: { type: String, required: true },
  timestamp: { type: Date, default: Date.now, index: true }
}, { versionKey: false });

module.exports = mongoose.model('Telemetry', telemetrySchema);
