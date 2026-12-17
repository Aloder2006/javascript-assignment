const User = require('../app/users/model');
const { AppError } = require('./error');
const { objectId } = require('./input');

async function currentUser(req, res, next) {
  const id = objectId(req.query.id ?? req.query.userId, 'id');
  if (!(await User.exists({ _id: id }))) throw new AppError(404, 'User not found');
  req.userId = id;
  next();
}

module.exports = currentUser;
