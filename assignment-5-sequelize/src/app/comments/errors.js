const AppError = require('../../common/errors');

module.exports = {
  commentNotFound: () => new AppError(404, 'Comment not found.'),
  noComments: () => new AppError(404, 'no comments found.'),
  noDetails: () => new AppError(404, 'no comment found'),
  notCommentOwner: () => new AppError(403, 'You are not authorized to update this comment.')
};
