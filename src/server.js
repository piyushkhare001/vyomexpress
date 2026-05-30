const app = require('./app');
const env = require('./config/env');
const logger = require('./config/logger');
const sequelize = require('./config/database');
require('./models');
const { startBot } = require('./bot/client');

async function startServer() {
  try {
    await sequelize.authenticate();
    logger.info('Database connection established');

    app.listen(env.port, () => {
      logger.info(`API server running on port ${env.port}`);
      logger.info(`Swagger docs available at ${env.apiBaseUrl}/api-docs`);
    });

    await startBot();
  } catch (error) {
    logger.error('Failed to start application', error);
    process.exit(1);
  }
}

startServer();
