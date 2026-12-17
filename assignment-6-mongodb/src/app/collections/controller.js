const service = require('./service');

async function createBooks(req, res) {
  res.status(201).json(await service.createBooks());
}

async function insertAuthor(req, res) {
  res.status(201).json(await service.insertAuthor(req.body));
}

async function createCappedLogs(req, res) {
  res.status(201).json(await service.createCappedLogs());
}

async function createTitleIndex(req, res) {
  res.type('text/plain').send(await service.createTitleIndex());
}

module.exports = { createBooks, insertAuthor, createCappedLogs, createTitleIndex };
