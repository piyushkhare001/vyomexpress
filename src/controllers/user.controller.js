const asyncHandler = require('../utils/asyncHandler');
const { successResponse } = require('../utils/response');

const getMe = asyncHandler(async (req, res) => {
  return successResponse(res, 200, 'User profile fetched successfully', {
    user: req.user,
  });
});

module.exports = { getMe };
