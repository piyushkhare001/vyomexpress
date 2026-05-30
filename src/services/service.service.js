const ApiError = require('../utils/ApiError');
const { Service, User } = require('../models');

async function createService({ name, description, userId }) {
  const user = await User.findByPk(userId);

  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  return Service.create({
    name,
    description,
    createdBy: user.id,
  });
}

async function listServices(userId) {
  return Service.findAll({
    where: { createdBy: userId },
    order: [['createdAt', 'DESC']],
  });
}

module.exports = { createService, listServices };
