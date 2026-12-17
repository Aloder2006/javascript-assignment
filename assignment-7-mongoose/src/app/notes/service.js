const notes = require('./repository');
const errors = require('./errors');
const { AppError } = require('../../common/error');
const { objectId, pick, text } = require('../../common/input');

function noteFields(body, partial = false) {
  const data = pick(body, ['title', 'content']);
  for (const key of ['title', 'content']) {
    if (!partial || Object.hasOwn(data, key)) text(data[key], key);
  }
  if (!Object.keys(data).length) throw new AppError(400, 'No note fields to update');
  return data;
}

async function get(userId, id) {
  const note = await notes.findById(id);
  if (!note) throw errors.notFound();
  if (!note.userId.equals(userId)) throw errors.notOwner();
  return note;
}

async function create(userId, body) {
  await notes.create({ ...noteFields(body), userId });
}

async function update(userId, id, body) {
  await get(userId, id);
  const note = await notes.update({ _id: id, userId }, noteFields(body, true));
  if (!note) throw errors.notFound();
  return note;
}

async function replace(userId, id, body) {
  const previous = await get(userId, id);
  if (body?.userId !== undefined && !userId.equals(objectId(body.userId, 'userId'))) {
    throw errors.notOwner();
  }
  const data = { ...noteFields(body), userId, createdAt: previous.createdAt };
  const note = await notes.replace({ _id: id, userId }, data);
  if (!note) throw errors.notFound();
  return note;
}

async function updateAll(userId, title) {
  const result = await notes.updateAll(userId, text(title, 'title'));
  if (!result.matchedCount) throw errors.noNote();
}

async function remove(userId, id) {
  await get(userId, id);
  const note = await notes.remove({ _id: id, userId });
  if (!note) throw errors.notFound();
  return note;
}

async function byContent(userId, content) {
  const note = await notes.findByContent(userId, text(content, 'content'));
  if (!note) throw errors.noNote();
  return note;
}

function aggregate(userId, title) {
  return notes.aggregate(userId, title === undefined ? undefined : text(title, 'title'));
}

module.exports = {
  create, update, replace, updateAll, remove, get, byContent, aggregate,
  list: notes.list, withUser: notes.withUser, removeAll: notes.removeAll
};
