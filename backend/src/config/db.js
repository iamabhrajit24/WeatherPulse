const mongoose = require('mongoose');
const logger = require('../utils/logger');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/weatherpulse');
    logger.info(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    logger.error(`Error connecting to MongoDB: ${error.message}. Please ensure MongoDB is running.`);
    // Removed process.exit(1) so nodemon does not crash.
    // The application will stay alive, but database operations will fail until MongoDB is started.
  }
};

module.exports = connectDB;
