const cron = require('node-cron');
const weatherService = require('../services/weatherService');
const logger = require('../utils/logger');

// Run every 10 minutes
cron.schedule('*/10 * * * *', async () => {
  logger.info('Running weather telemetry job...');
  await weatherService.fetchWeather();
});
