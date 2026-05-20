const cache = require('../utils/cache');
const Telemetry = require('../models/Telemetry');

exports.getCurrentWeather = async (req, res) => {
  try {
    let weather = cache.get('current_weather');
    if (!weather) {
      // If not in cache, get latest from DB
      weather = await Telemetry.findOne().sort({ timestamp: -1 });
      if (weather) {
        // Strip Mongoose fields
        weather = {
          temperature: weather.temperature,
          humidity: weather.humidity,
          windSpeed: weather.windSpeed,
          weatherCondition: weather.weatherCondition,
          city: weather.city
        };
      }
    }
    
    if (!weather) {
      return res.status(404).json({ error: 'No weather data available' });
    }
    res.json(weather);
  } catch (error) {
    res.status(500).json({ error: 'Server error retrieving weather' });
  }
};
