const DeviceState = require('../models/DeviceState');

exports.getDeviceStates = async (req, res) => {
  try {
    const devices = await DeviceState.find();
    res.json(devices);
  } catch (error) {
    res.status(500).json({ error: 'Server error retrieving device states' });
  }
};
