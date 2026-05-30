const fs = require('fs');
const path = require('path');
const winston = require('winston');
const env = require('./env');

const logsDir = path.resolve('logs');
const logFile = path.join(logsDir, 'app.log');
const fiveMb = 5 * 1024 * 1024;

fs.mkdirSync(logsDir, { recursive: true });

const logger = winston.createLogger({
  level: env.nodeEnv === 'production' ? 'info' : 'debug',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({
      filename: logFile,
      maxsize: fiveMb,
      maxFiles: 1,
      tailable: true,
    }),
  ],
});

module.exports = logger;
