const service = require('./service');
const { objectId } = require('../../common/input');
const { AppError } = require('../../common/error');

async function signup(req, res) {
  await service.signup(req.body);
  res.status(201).json({ message: 'User added successfully.' });
}

async function login(req, res) {
  res.json(await service.login(req.body));
}

async function get(req, res) {
  res.json(await service.get(req.userId));
}

async function update(req, res) {
  if (!req.userId.equals(objectId(req.params.id, 'path id'))) {
    throw new AppError(403, 'You can only update yourself');
  }
  await service.update(req.userId, req.body);
  res.json({ message: 'User updated' });
}

async function remove(req, res) {
  await service.remove(req.userId);
  res.json({ message: 'User deleted' });
}

module.exports = { signup, login, get, update, remove };
