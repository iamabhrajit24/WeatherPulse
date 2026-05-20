const logger = require('./logger');

class CircuitBreaker {
  constructor(failureThreshold = 3, cooldownPeriod = 600000) { // 10 minutes default
    this.failureThreshold = failureThreshold;
    this.cooldownPeriod = cooldownPeriod;
    this.failureCount = 0;
    this.state = 'CLOSED'; // 'CLOSED', 'OPEN', 'HALF_OPEN'
    this.nextAttempt = Date.now();
  }

  async execute(action) {
    if (this.state === 'OPEN') {
      if (Date.now() > this.nextAttempt) {
        this.state = 'HALF_OPEN';
        logger.info('Circuit breaker entering HALF_OPEN state');
      } else {
        throw new Error('Circuit breaker is OPEN. API calls are suspended.');
      }
    }

    try {
      const response = await action();
      this.onSuccess();
      return response;
    } catch (error) {
      this.onFailure();
      throw error;
    }
  }

  onSuccess() {
    this.failureCount = 0;
    if (this.state === 'HALF_OPEN') {
      logger.info('Circuit breaker entering CLOSED state');
      this.state = 'CLOSED';
    }
  }

  onFailure() {
    this.failureCount += 1;
    if (this.failureCount >= this.failureThreshold) {
      this.state = 'OPEN';
      this.nextAttempt = Date.now() + this.cooldownPeriod;
      logger.warn(`Circuit breaker is OPEN. API calls suspended for ${this.cooldownPeriod / 60000} minutes.`);
    }
  }
  
  getState() {
      return {
          state: this.state,
          failureCount: this.failureCount,
          nextAttempt: this.nextAttempt
      };
  }
}

module.exports = new CircuitBreaker();
