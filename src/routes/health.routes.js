const express = require('express');
const sequelize = require('../config/database');

const router = express.Router();

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Check API health
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: API is healthy
 */
router.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'VyomXpress API is healthy',
    data: {
      status: 'ok',
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    },
  });
});

/**
 * @swagger
 * /health/ready:
 *   get:
 *     summary: Check API readiness and database connectivity
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: API is ready
 *       503:
 *         description: Database connection failed
 */
router.get('/ready', async (req, res) => {
  try {
    await sequelize.authenticate();
    return res.status(200).json({
      success: true,
      message: 'VyomXpress API is ready',
      data: { database: 'connected' },
    });
  } catch {
    return res.status(503).json({
      success: false,
      message: 'Database connection failed',
      errors: [],
    });
  }
});

module.exports = router;
