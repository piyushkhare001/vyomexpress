const ApiError = require('../utils/ApiError');
const { verifyAccessToken } = require('../utils/jwt');
const userService = require('../services/user.service');

async function authenticate(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new ApiError(401, 'Access token is required');
    }

    const token = authHeader.split(' ')[1];
    const payload = verifyAccessToken(token);
    req.user = await userService.getUserById(payload.sub);
    return next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return next(new ApiError(401, 'Invalid or expired access token'));
    }

    return next(error);
  }
}

module.exports = authenticate;
