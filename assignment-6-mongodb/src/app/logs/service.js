const { ObjectId } = require('mongodb');
const repository = require('./repository');
const { invalidLog, invalidBookId } = require('./errors');
const { isDocument, text } = require('../../common/validation');

function insertLog(log) {
  if (!isDocument(log)) throw invalidLog();
  if (typeof log.book_id !== 'string' || !ObjectId.isValid(log.book_id)) throw invalidBookId();
  return repository.insertLog({ ...log, book_id: new ObjectId(log.book_id), action: text(log.action, 'action') });
}

module.exports = { insertLog, withBooks: repository.withBooks };
