const swaggerJsdoc = require('swagger-jsdoc');
const env = require('../config/env');

const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'VyomXpress Backend API',
      version: '1.0.0',
      description: 'Express, MySQL, Sequelize, JWT Authentication, and Discord bot integration.',
    },
    servers: [
      {
        url: env.apiBaseUrl,
        description: env.nodeEnv,
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        SignupRequest: {
          type: 'object',
          required: ['username', 'email', 'password'],
          properties: {
            username: { type: 'string', example: 'piyush' },
            email: { type: 'string', example: 'piyush@example.com' },
            password: { type: 'string', example: 'Pass@1234' },
          },
        },
        LoginRequest: {
          type: 'object',
          required: ['identifier', 'password'],
          properties: {
            identifier: { type: 'string', example: 'piyush@example.com' },
            password: { type: 'string', example: 'Pass@1234' },
          },
        },
        ServiceRequest: {
          type: 'object',
          required: ['name'],
          properties: {
            name: { type: 'string', example: 'Parcel Delivery' },
            description: { type: 'string', example: 'Fast city parcel delivery' },
          },
        },
      },
    },
  },
  apis: ['./src/routes/*.js'],
});

module.exports = swaggerSpec;
