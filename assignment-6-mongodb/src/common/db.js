const { MongoClient } = require('mongodb');
const { HttpError } = require('./errors');

let client;
let db;

async function connect() {
  client = new MongoClient(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017', {
    serverSelectionTimeoutMS: 5000
  });
  await client.connect();
  db = client.db(process.env.DB_NAME || 'assignment7_api');
}

function database() {
  return db;
}

async function requireCollection(name, setupRoute) {
  const exists = await db.listCollections({ name }, { nameOnly: true }).hasNext();
  if (!exists) throw new HttpError(409, `Run POST ${setupRoute} first`);
  return db.collection(name);
}

async function close() {
  if (client) await client.close();
}

module.exports = { connect, database, requireCollection, close };
