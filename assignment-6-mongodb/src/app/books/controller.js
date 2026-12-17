const service = require('./service');

async function insertBook(req, res) {
  res.status(201).json(await service.insertBook(req.body));
}

async function insertBatch(req, res) {
  res.status(201).json(await service.insertBatch(req.body));
}

async function updateFuture(req, res) {
  res.json(await service.updateFuture());
}

async function findByTitle(req, res) {
  res.json(await service.findByTitle(req.query.title));
}

async function findByYear(req, res) {
  res.json(await service.findByYear(req.query));
}

async function findByGenre(req, res) {
  res.json(await service.findByGenre(req.query.genre));
}

async function skipLimit(req, res) {
  res.json(await service.skipLimit());
}

async function findIntegerYears(req, res) {
  res.json(await service.findIntegerYears());
}

async function excludeGenres(req, res) {
  res.json(await service.excludeGenres());
}

async function deleteBeforeYear(req, res) {
  res.json(await service.deleteBeforeYear(req.query.year));
}

async function aggregateByYear(req, res) {
  res.json(await service.aggregateByYear());
}

async function aggregateFields(req, res) {
  res.json(await service.aggregateFields());
}

async function aggregateGenres(req, res) {
  res.json(await service.aggregateGenres());
}

async function aggregateLogs(req, res) {
  res.json(await service.aggregateLogs());
}

module.exports = {
  insertBook, insertBatch, updateFuture, findByTitle, findByYear, findByGenre,
  skipLimit, findIntegerYears, excludeGenres, deleteBeforeYear,
  aggregateByYear, aggregateFields, aggregateGenres, aggregateLogs
};
