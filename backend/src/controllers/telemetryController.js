const Telemetry = require('../models/Telemetry');

exports.getTelemetryHistory = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 50;
    const history = await Telemetry.find()
      .sort({ timestamp: -1 })
      .limit(limit);
    
    res.json(history);
  } catch (error) {
    res.status(500).json({ error: 'Server error retrieving telemetry history' });
  }
};
