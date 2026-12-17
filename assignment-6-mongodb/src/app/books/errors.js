const { HttpError } = require('../../common/errors');

function invalidBook() {
  return new HttpError(400, 'Send one book object');
}

function invalidBatch() {
  return new HttpError(400, 'Send an array of at least three book objects');
}

function invalidRange() {
  return new HttpError(400, 'from must be less than or equal to to');
}

function bookNotFound() {
  return new HttpError(404, 'Book not found');
}

module.exports = { invalidBook, invalidBatch, invalidRange, bookNotFound };
