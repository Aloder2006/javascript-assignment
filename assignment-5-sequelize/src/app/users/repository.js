const User = require('./model');

function findByEmail(email) {
  return User.findOne({ where: { email }, attributes: ['id', 'name', 'email', 'role', 'createdAt', 'updatedAt'] });
}

function findPublicById(id) {
  return User.findByPk(id, { attributes: ['id', 'name', 'email', 'createdAt', 'updatedAt'] });
}

async function createOrUpdate(id, data) {
  const user = await User.findByPk(id);
  if (user) return user.set(data).save({ validate: false });
  return User.build({ id, ...data }).save({ validate: false });
}

module.exports = { findByEmail, findPublicById, createOrUpdate };
