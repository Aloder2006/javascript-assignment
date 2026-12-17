const { HttpError } = require('../../common/errors');

function invalidAuthor() {
  return new HttpError(400, 'Send one author object');
}

module.exports = { invalidAuthor };
