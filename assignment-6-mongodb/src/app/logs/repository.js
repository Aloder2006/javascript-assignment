const { database, requireCollection } = require('../../common/db');

async function insertLog(log) {
  const logs = await requireCollection('logs', '/collection/logs/capped');
  return logs.insertOne(log);
}

function withBooks() {
  return database().collection('logs').aggregate([
    {
      $lookup: {
        from: 'books',
        localField: 'book_id',
        foreignField: '_id',
        pipeline: [{ $project: { _id: 0, title: 1, author: 1, year: 1 } }],
        as: 'book_details'
      }
    },
    { $project: { _id: 0, action: 1, book_details: 1 } }
  ]).toArray();
}

module.exports = { insertLog, withBooks };
