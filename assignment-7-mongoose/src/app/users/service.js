const bcrypt = require('bcryptjs');
const users = require('./repository');
const errors = require('./errors');
const { AppError } = require('../../common/error');
const { pick, text } = require('../../common/input');

const fields = ['name', 'email', 'phone', 'age'];
const normalizeEmail = email => text(email, 'email').trim().toLowerCase();

async function signup(body) {
  const data = pick(body, fields);
  data.email = normalizeEmail(data.email);
  const password = text(body?.password, 'password');
  if (bcrypt.truncates(password)) throw new AppError(400, 'Password must be at most 72 bytes');
  if (await users.existsByEmail(data.email)) throw errors.duplicateEmail();
  data.password = await bcrypt.hash(password, 10);
  await users.create(data);
}

async function login(body) {
  const { email, password } = body || {};
  if (typeof email !== 'string' || typeof password !== 'string' || bcrypt.truncates(password)) {
    throw errors.invalidLogin();
  }
  const user = await users.findForLogin(email.trim().toLowerCase());
  if (!user || !(await bcrypt.compare(password, user.password))) throw errors.invalidLogin();
  return { message: 'Logged in successfully', userId: user.id };
}

async function get(id) {
  const user = await users.findById(id);
  if (!user) throw errors.notFound();
  return user;
}

async function update(id, body) {
  const data = pick(body, fields);
  if (!Object.keys(data).length) throw new AppError(400, 'No user fields to update');
  if (Object.hasOwn(data, 'email')) {
    data.email = normalizeEmail(data.email);
    const existing = await users.existsByEmail(data.email);
    if (existing && !id.equals(existing._id)) throw errors.duplicateEmail();
  }
  if (!(await users.update(id, data))) throw errors.notFound();
}

async function remove(id) {
  if (!(await users.remove(id))) throw errors.notFound();
}

module.exports = { signup, login, get, update, remove };
