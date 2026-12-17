const { HttpError } = require('../../common/errors');

function invalidLog() {
  return new HttpError(400, 'Send one log object');
}

function invalidBookId() {
  return new HttpError(400, 'book_id must be a 24-character ObjectId string');
}

module.exports = { invalidLog, invalidBookId };
