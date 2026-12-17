const AppError = require('../../../common/errors');
const { readText } = require('../../../common/validation');

function signupInput({ name, email, password } = {}) {
  return { name, email, password };
}

function updateInput(body = {}) {
  const details = {};
  for (const field of ['name', 'email', 'password']) {
    if (Object.hasOwn(body, field)) details[field] = readText(body[field], field);
  }
  if (Object.hasOwn(body, 'role')) {
    if (!['user', 'admin'].includes(body.role)) throw new AppError(400, 'Invalid role.');
    details.role = body.role;
  }
  return details;
}

module.exports = { signupInput, updateInput };
