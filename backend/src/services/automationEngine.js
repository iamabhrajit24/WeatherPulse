const DeviceState = require('../models/DeviceState');
const Alert = require('../models/Alert');
const NotificationService = require('./notificationService');
const logger = require('../utils/logger');

class AutomationEngine {
  async evaluate(telemetryData) {
    logger.info('Evaluating automation rules...');
    const { temperature, windSpeed, weatherCondition } = telemetryData;

    await this.evaluateSprinklers(weatherCondition);
    await this.evaluateDrones(windSpeed);
    await this.evaluateCooling(temperature);
  }

  async setDeviceState(deviceId, newState, reason) {
    try {
      const device = await DeviceState.findOne({ deviceId });
      if (!device) {
        const newDevice = new DeviceState({ deviceId, state: newState });
        await newDevice.save();
        await this.logAction(deviceId, newState, reason);
        return;
      }

      if (device.state !== newState) {
        device.state = newState;
        device.lastUpdated = new Date();
        await device.save();
        await this.logAction(deviceId, newState, reason);
      }
    } catch (error) {
      logger.error(`Failed to update device state for ${deviceId}: ${error.message}`);
    }
  }

  async logAction(deviceId, state, reason) {
    const message = `Device ${deviceId} changed to ${state}. Reason: ${reason}`;
    logger.info(message);
    
    // Create an alert event for state changes
    const alert = new Alert({
      type: 'OPTIMIZATION',
      message: message,
      severity: 'INFO'
    });
    await alert.save();
    
    // Broadcast notification
    await NotificationService.broadcast(message, 'INFO');
  }

  async evaluateSprinklers(condition) {
    const rainConditions = ['Rain', 'Drizzle', 'Thunderstorm'];
    if (rainConditions.includes(condition)) {
      await this.setDeviceState('sprinkler_system', 'SUSPENDED', 'Rain detected');
    } else {
      await this.setDeviceState('sprinkler_system', 'ACTIVE', 'Clear weather');
    }
  }

  async evaluateDrones(windSpeed) {
    if (windSpeed > 10) { // arbitrary threshold for example
      await this.setDeviceState('drone_fleet', 'SUSPENDED', `High wind speed: ${windSpeed}m/s`);
    } else {
      await this.setDeviceState('drone_fleet', 'ACTIVE', 'Safe wind speed');
    }
  }

  async evaluateCooling(temperature) {
    if (temperature > 30) {
      await this.setDeviceState('cooling_fan', 'ACTIVE', `High temperature: ${temperature}°C`);
      
      const alert = new Alert({
        type: 'SAFETY',
        message: `High temperature alert: ${temperature}°C`,
        severity: 'WARNING'
      });
      await alert.save();
      await NotificationService.broadcast(alert.message, alert.severity);

    } else {
      await this.setDeviceState('cooling_fan', 'INACTIVE', `Normal temperature: ${temperature}°C`);
    }
  }
}

module.exports = new AutomationEngine();
