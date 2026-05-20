const axios = require('axios');
const Telemetry = require('../models/Telemetry');
const AutomationEngine = require('./automationEngine');
const cache = require('../utils/cache');
const circuitBreaker = require('../utils/circuitBreaker');
const logger = require('../utils/logger');

class WeatherService {
  async fetchWeather() {
    const city = process.env.CITY || 'London';
    const apiKey = process.env.OPENWEATHER_API_KEY;
    
    if (!apiKey || apiKey === 'your_openweather_api_key') {
      logger.warn('OpenWeather API Key is not configured. Skipping weather fetch.');
      return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

    try {
      const response = await circuitBreaker.execute(() => axios.get(url));
      const data = response.data;

      const telemetryData = {
        temperature: data.main.temp,
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        weatherCondition: data.weather[0].main,
        city: data.name
      };

      cache.set('current_weather', telemetryData, 600); // 10 mins cache

      await this.processTelemetry(telemetryData);
    } catch (error) {
      logger.error(`Weather fetch failed: ${error.message}`);
    }
  }

  async processTelemetry(data) {
    const lastTelemetry = await Telemetry.findOne().sort({ timestamp: -1 });

    let shouldSave = true;
    if (lastTelemetry) {
      const tempDelta = Math.abs(data.temperature - lastTelemetry.temperature);
      const humDelta = Math.abs(data.humidity - lastTelemetry.humidity);
      const windDelta = Math.abs(data.windSpeed - lastTelemetry.windSpeed);
      
      // Threshold-based detection
      if (tempDelta < 0.5 && humDelta < 5 && windDelta < 2 && data.weatherCondition === lastTelemetry.weatherCondition) {
        shouldSave = false;
      }
    }

    if (shouldSave) {
      const newTelemetry = new Telemetry(data);
      await newTelemetry.save();
      logger.info('New telemetry data persisted due to significant changes.');
    }

    // Always evaluate automation rules on new fetch
    await AutomationEngine.evaluate(data);
  }
}

module.exports = new WeatherService();
