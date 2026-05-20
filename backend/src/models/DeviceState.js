const mongoose = require('mongoose');

const deviceStateSchema = new mongoose.Schema({
  deviceId: { type: String, required: true, unique: true },
  state: { type: String, enum: ['ACTIVE', 'INACTIVE', 'SUSPENDED'], default: 'INACTIVE' },
  lastUpdated: { type: Date, default: Date.now }
}, { versionKey: false });

module.exports = mongoose.model('DeviceState', deviceStateSchema);
