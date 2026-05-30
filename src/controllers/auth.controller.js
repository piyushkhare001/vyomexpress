const asyncHandler = require('../utils/asyncHandler');
const { successResponse } = require('../utils/response');
const authService = require('../services/auth.service');

const signup = asyncHandler(async (req, res) => {
  const result = await authService.signup(req.body);
  return successResponse(res, 201, 'Signup successful', result);
});

const login = asyncHandler(async (req, res) => {
  const result = await authService.login(req.body);
  return successResponse(res, 200, 'Login successful', result);
});

module.exports = { signup, login };
