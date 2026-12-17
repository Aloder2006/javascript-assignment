const repository = require('./repository');
const logs = require('../logs/service');
const { isDocument, text, year } = require('../../common/validation');
const { invalidBook, invalidBatch, invalidRange, bookNotFound } = require('./errors');

function insertBook(book) {
  if (!isDocument(book)) throw invalidBook();
  return repository.insertBook(book);
}

function insertBatch(batch) {
  if (!Array.isArray(batch) || batch.length < 3 || !batch.every(isDocument)) throw invalidBatch();
  return repository.insertBatch(batch);
}

async function findByTitle(title) {
  const book = await repository.findByTitle(text(title, 'title'));
  if (!book) throw bookNotFound();
  return book;
}

function findByYear(query) {
  const from = year(query.from, 'from');
  const to = year(query.to, 'to');
  if (from > to) throw invalidRange();
  return repository.findByYear(from, to);
}

function findByGenre(genre) {
  return repository.findByGenre(text(genre, 'genre'));
}

function deleteBeforeYear(before) {
  return repository.deleteBeforeYear(year(before, 'year'));
}

module.exports = {
  ...repository, insertBook, insertBatch, findByTitle, findByYear,
  findByGenre, deleteBeforeYear, aggregateLogs: logs.withBooks
};
