const ApiError = require('../utils/ApiError');
const logger = require('../config/logger');

function notFoundHandler(req, res, next) {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`));
}

function errorHandler(error, req, res, _next) {
  const statusCode = error.statusCode || 500;
  const message = statusCode === 500 ? 'Internal server error' : error.message;

  if (statusCode === 500) {
    logger.error(error);
  }

  return res.status(statusCode).json({
    success: false,
    message,
    errors: error.errors || [],
  });
}

module.exports = { errorHandler, notFoundHandler };
