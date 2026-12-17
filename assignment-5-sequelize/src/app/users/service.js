const User = require('./model');
const repo = require('./repository');
const { duplicateEmail, userNotFound } = require('./errors');

async function signup(data) {
  if (typeof data.email === 'string' && await repo.findByEmail(data.email)) throw duplicateEmail();
  await User.build(data).save();
}

async function byEmail(email) {
  const user = await repo.findByEmail(email);
  if (!user) throw userNotFound();
  return user;
}

async function byId(id) {
  const user = await repo.findPublicById(id);
  if (!user) throw userNotFound();
  return user;
}

module.exports = { signup, byEmail, byId, createOrUpdate: repo.createOrUpdate };
