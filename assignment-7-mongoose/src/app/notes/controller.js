const service = require('./service');
const { objectId, pageNumber } = require('../../common/input');

const noteId = req => objectId(req.params.noteId ?? req.params.id, 'noteId');

function asNote(doc) {
  const { _id, ...data } = doc.toObject();
  return { id: _id, ...data };
}

async function create(req, res) {
  await service.create(req.userId, req.body);
  res.status(201).json({ message: 'Note created' });
}

async function update(req, res) {
  const note = await service.update(req.userId, noteId(req), req.body);
  res.json({ message: 'updated', note: asNote(note) });
}

async function replace(req, res) {
  res.json(asNote(await service.replace(req.userId, noteId(req), req.body)));
}

async function updateAll(req, res) {
  await service.updateAll(req.userId, req.body?.title);
  res.json({ message: 'All notes updated' });
}

async function remove(req, res) {
  const note = await service.remove(req.userId, noteId(req));
  res.json({ message: 'deleted', note: asNote(note) });
}

async function list(req, res) {
  const page = pageNumber(req.query.page, 'page', 1, 1000000);
  const limit = pageNumber(req.query.limit, 'limit', 10, 100);
  res.json((await service.list(req.userId, page, limit)).map(asNote));
}

async function get(req, res) {
  res.json(asNote(await service.get(req.userId, noteId(req))));
}

async function byContent(req, res) {
  res.json(asNote(await service.byContent(req.userId, req.query.content)));
}

async function withUser(req, res) {
  res.json(await service.withUser(req.userId));
}

async function aggregate(req, res) {
  res.json(await service.aggregate(req.userId, req.query.title));
}

async function removeAll(req, res) {
  await service.removeAll(req.userId);
  res.json({ message: 'Deleted' });
}

module.exports = { create, update, replace, updateAll, remove, list, get, byContent, withUser, aggregate, removeAll };
