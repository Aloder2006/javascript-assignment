const { database, requireCollection } = require('../../common/db');

const withoutId = { projection: { _id: 0 } };

function books() {
  return database().collection('books');
}

async function insertBook(book) {
  const collection = await requireCollection('books', '/collection/books');
  return collection.insertOne(book);
}

async function insertBatch(batch) {
  const collection = await requireCollection('books', '/collection/books');
  const { acknowledged, insertedIds } = await collection.insertMany(batch);
  return { acknowledged, insertedIds };
}

async function updateFuture() {
  const { acknowledged, matchedCount, modifiedCount } = await books().updateOne(
    { title: 'Future' }, { $set: { year: 2022 } }
  );
  return { acknowledged, matchedCount, modifiedCount };
}

function findByTitle(title) {
  return books().findOne({ title });
}

function findByYear(from, to) {
  return books().find({ year: { $gte: from, $lte: to } }, withoutId).toArray();
}

function findByGenre(genre) {
  return books().find({ genres: genre }, withoutId).toArray();
}

function skipLimit() {
  return books().find().sort({ year: -1, _id: 1 }).skip(2).limit(3).toArray();
}

function findIntegerYears() {
  return books().find({ $expr: { $in: [{ $type: '$year' }, ['int', 'long']] } }).toArray();
}

function excludeGenres() {
  return books().find({ genres: { $nin: ['Horror', 'Science Fiction'] } }).toArray();
}

function deleteBeforeYear(year) {
  return books().deleteMany({ year: { $lt: year } });
}

function aggregateByYear() {
  return books().aggregate([
    { $match: { year: { $gt: 2000 } } },
    { $sort: { year: -1 } },
    { $project: { _id: 0 } }
  ]).toArray();
}

function aggregateFields() {
  return books().aggregate([
    { $match: { year: { $gt: 2000 } } },
    { $project: { _id: 0, title: 1, author: 1, year: 1 } }
  ]).toArray();
}

function aggregateGenres() {
  return books().aggregate([
    { $unwind: '$genres' },
    { $project: { _id: 0, title: 1, genres: 1 } }
  ]).toArray();
}

module.exports = {
  insertBook, insertBatch, updateFuture, findByTitle, findByYear, findByGenre,
  skipLimit, findIntegerYears, excludeGenres, deleteBeforeYear,
  aggregateByYear, aggregateFields, aggregateGenres
};
