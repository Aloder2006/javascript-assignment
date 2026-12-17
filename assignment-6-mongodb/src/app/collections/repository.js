const { database, requireCollection } = require('../../common/db');

async function createBooks() {
  await database().createCollection('books', {
    validator: {
      $jsonSchema: {
        bsonType: 'object',
        required: ['title'],
        properties: { title: { bsonType: 'string', minLength: 1, pattern: '\\S' } }
      }
    }
  });
  return { ok: 1 };
}

function insertAuthor(author) {
  return database().collection('authors').insertOne(author);
}

async function createCappedLogs() {
  await database().createCollection('logs', { capped: true, size: 1024 * 1024 });
  return { ok: 1 };
}

async function createTitleIndex() {
  const books = await requireCollection('books', '/collection/books');
  return books.createIndex({ title: 1 });
}

module.exports = { createBooks, insertAuthor, createCappedLogs, createTitleIndex };
