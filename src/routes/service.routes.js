const express = require('express');
const serviceController = require('../controllers/service.controller');
const authenticate = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validate.middleware');
const { createServiceSchema } = require('../validators/service.validator');

const router = express.Router();

/**
 * @swagger
 * /api/v1/services:
 *   get:
 *     summary: List services created by the authenticated user
 *     tags: [Services]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Services fetched successfully
 */
router.get('/', authenticate, serviceController.listServices);

/**
 * @swagger
 * /api/v1/services:
 *   post:
 *     summary: Create a service for the authenticated user
 *     tags: [Services]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ServiceRequest'
 *     responses:
 *       201:
 *         description: Service created successfully
 *       401:
 *         description: Missing or invalid token
 */
router.post('/', authenticate, validate(createServiceSchema), serviceController.createService);

module.exports = router;
