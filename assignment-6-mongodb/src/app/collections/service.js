const repository = require('./repository');
const { invalidAuthor } = require('./errors');
const { isDocument, text } = require('../../common/validation');

function insertAuthor(author) {
  if (!isDocument(author)) throw invalidAuthor();
  return repository.insertAuthor({ ...author, name: text(author.name, 'name') });
}

module.exports = { ...repository, insertAuthor };
