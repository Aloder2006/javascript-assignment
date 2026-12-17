const AppError = require('../../common/errors');

module.exports = {
  duplicateEmail: () => new AppError(409, 'Email already exists.'),
  userNotFound: () => new AppError(404, 'no user found')
};
