const sequelize = require('../config/database');
const User = require('./user.model');
const Service = require('./service.model');

User.hasMany(Service, {
  foreignKey: 'createdBy',
  as: 'services',
});

Service.belongsTo(User, {
  foreignKey: 'createdBy',
  as: 'creator',
});

module.exports = {
  sequelize,
  User,
  Service,
};
