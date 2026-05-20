const axios = require('axios');
const logger = require('../utils/logger');

class NotificationService {
  static async sendDiscordAlert(message, severity = 'INFO') {
    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
    if (!webhookUrl || webhookUrl === 'your_discord_webhook_url') return;

    const colors = {
      INFO: 3447003, // Blue
      WARNING: 16776960, // Yellow
      CRITICAL: 16711680 // Red
    };

    try {
      await axios.post(webhookUrl, {
        embeds: [{
          title: `WeatherPulse Alert [${severity}]`,
          description: message,
          color: colors[severity] || colors.INFO,
          timestamp: new Date().toISOString()
        }]
      });
    } catch (error) {
      logger.error(`Failed to send Discord alert: ${error.message}`);
    }
  }

  static async sendTelegramAlert(message) {
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;
    
    if (!botToken || botToken === 'your_telegram_bot_token' || !chatId || chatId === 'your_telegram_chat_id') return;

    try {
      await axios.post(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        chat_id: chatId,
        text: `*WeatherPulse Alert*\n${message}`,
        parse_mode: 'Markdown'
      });
    } catch (error) {
      logger.error(`Failed to send Telegram alert: ${error.message}`);
    }
  }

  static async broadcast(message, severity) {
    await Promise.all([
      this.sendDiscordAlert(message, severity),
      this.sendTelegramAlert(message)
    ]);
  }
}

module.exports = NotificationService;
