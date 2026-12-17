const service = require('./service');
const { signupInput, updateInput } = require('./dto/user');
const { readId, readText } = require('../../common/validation');

async function signup(req, res) {
  await service.signup(signupInput(req.body ?? {}));
  res.status(201).json({ message: 'User added successfully.' });
}

async function put(req, res) {
  await service.createOrUpdate(readId(req.params.id, 'id'), updateInput(req.body ?? {}));
  res.json({ message: 'User created or updated successfully' });
}

async function byEmail(req, res) {
  res.json({ user: await service.byEmail(readText(req.query.email, 'email').trim()) });
}

async function byId(req, res) {
  res.json(await service.byId(readId(req.params.id, 'id')));
}

module.exports = { signup, put, byEmail, byId };
