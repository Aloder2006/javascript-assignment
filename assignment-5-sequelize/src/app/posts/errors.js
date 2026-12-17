const AppError = require('../../common/errors');

module.exports = {
  postNotFound: () => new AppError(404, 'Post not found.'),
  notPostOwner: () => new AppError(403, 'You are not authorized to delete this post.')
};
