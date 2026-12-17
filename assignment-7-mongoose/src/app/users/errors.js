const { AppError } = require('../../common/error');

module.exports = {
  notFound: () => new AppError(404, 'User not found'),
  duplicateEmail: () => new AppError(409, 'Email already exists.'),
  invalidLogin: () => new AppError(401, 'Invalid email or password')
};
