const { AppError } = require('../../common/error');

module.exports = {
  noNote: () => new AppError(404, 'No note found'),
  notFound: () => new AppError(404, 'Note not found'),
  notOwner: () => new AppError(403, 'You are not the owner')
};
