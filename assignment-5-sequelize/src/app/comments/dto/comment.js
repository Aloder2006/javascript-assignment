const AppError = require('../../../common/errors');
const { readText, readId } = require('../../../common/validation');

function commentInput({ content, postId, userId } = {}) {
  return { content: readText(content, 'content'), postId: readId(postId, 'postId'), userId: readId(userId, 'userId') };
}

function bulkInput(comments) {
  if (!Array.isArray(comments) || !comments.length) throw new AppError(400, 'comments must be a non-empty array.');
  return comments.map(comment => commentInput(comment ?? {}));
}

module.exports = { commentInput, bulkInput };
