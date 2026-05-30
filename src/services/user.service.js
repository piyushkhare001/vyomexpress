const ApiError = require('../utils/ApiError');
const { Service, User } = require('../models');

async function getUserById(id) {
  const user = await User.findByPk(id);

  if (!user) {
    throw new ApiError(404, 'User not found');
  }

  return user;
}

async function getUserByDiscordId(discordId) {
  const user = await User.findOne({
    where: { discordId },
    include: [{ model: Service, as: 'services', attributes: ['id'] }],
  });

  if (!user) {
    throw new ApiError(404, 'No backend user is linked with this Discord account');
  }

  return user;
}

module.exports = { getUserById, getUserByDiscordId };
