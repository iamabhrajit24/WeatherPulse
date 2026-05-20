const express = require('express');
const router = express.Router();
const cache = require('../utils/cache');
const circuitBreaker = require('../utils/circuitBreaker');

const weatherController = require('../controllers/weatherController');
const telemetryController = require('../controllers/telemetryController');
const deviceController = require('../controllers/deviceController');
const alertController = require('../controllers/alertController');

// Weather Routes
router.get('/weather/current', weatherController.getCurrentWeather);

// Telemetry Routes
router.get('/telemetry/history', telemetryController.getTelemetryHistory);

// Device Routes
router.get('/devices/states', deviceController.getDeviceStates);

// Alert Routes
router.get('/alerts', alertController.getAlerts);
router.patch('/alerts/:id/resolve', alertController.resolveAlert);

// Metrics & System Routes
router.get('/metrics', (req, res) => {
  res.json({
    cache: cache.getMetrics(),
    circuitBreaker: circuitBreaker.getState()
  });
});

module.exports = router;
