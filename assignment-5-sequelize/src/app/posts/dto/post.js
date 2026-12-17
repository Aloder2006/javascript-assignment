const { readId, readText } = require('../../../common/validation');

function postInput({ title, content, userId } = {}) {
  return { title: readText(title, 'title'), content: readText(content, 'content'), userId: readId(userId, 'userId') };
}

module.exports = { postInput };
