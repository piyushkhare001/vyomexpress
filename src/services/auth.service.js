const bcrypt = require('bcryptjs');
const { Op } = require('sequelize');
const ApiError = require('../utils/ApiError');
const { signAccessToken } = require('../utils/jwt');
const { User } = require('../models');

const SALT_ROUNDS = 12;

async function assertUniqueUser({ username, email, discordId }) {
  const filters = [{ username }, { email }];

  if (discordId) {
    filters.push({ discordId });
  }

  const existingUser = await User.findOne({ where: { [Op.or]: filters } });

  if (!existingUser) {
    return;
  }

  if (existingUser.username === username) {
    throw new ApiError(409, 'Username already exists');
  }

  if (existingUser.email === email) {
    throw new ApiError(409, 'Email already exists');
  }

  throw new ApiError(409, 'Discord account is already linked to another user');
}

async function signup({ username, email, password, discordId = null }) {
  await assertUniqueUser({ username, email, discordId });

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await User.create({ username, email, passwordHash, discordId });
  const accessToken = signAccessToken(user);

  return { user, accessToken };
}

async function login({ identifier, password }) {
  const user = await User.findOne({
    where: {
      [Op.or]: [{ username: identifier }, { email: identifier }],
    },
  });

  if (!user) {
    throw new ApiError(401, 'Invalid credentials');
  }

  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

  if (!isPasswordValid) {
    throw new ApiError(401, 'Invalid credentials');
  }

  return { user, accessToken: signAccessToken(user) };
}

module.exports = { signup, login };
