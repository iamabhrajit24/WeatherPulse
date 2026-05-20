const cron = require('node-cron');
const Telemetry = require('../models/Telemetry');
const Alert = require('../models/Alert');
const logger = require('../utils/logger');

// Run daily at midnight
cron.schedule('0 0 * * *', async () => {
  logger.info('Running cleanup jobs...');

  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  const threeDaysAgo = new Date();
  threeDaysAgo.setDate(threeDaysAgo.getDate() - 3);

  try {
    const telemetryResult = await Telemetry.deleteMany({ timestamp: { $lt: sevenDaysAgo } });
    logger.info(`Deleted ${telemetryResult.deletedCount} old telemetry records.`);

    const alertResult = await Alert.deleteMany({ timestamp: { $lt: threeDaysAgo }, resolved: true });
    logger.info(`Deleted ${alertResult.deletedCount} old resolved alerts.`);
  } catch (error) {
    logger.error(`Cleanup job failed: ${error.message}`);
  }
});
