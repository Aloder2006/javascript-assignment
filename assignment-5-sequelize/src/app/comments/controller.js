const service = require('./service');
const { commentInput, bulkInput } = require('./dto/comment');
const { readId, readText } = require('../../common/validation');

async function bulkCreate(req, res) {
  await service.bulkCreate(bulkInput(req.body?.comments));
  res.status(201).json({ message: 'comments created.' });
}

async function update(req, res) {
  const id = readId(req.params.commentId, 'commentId');
  const userId = readId(req.body?.userId, 'userId');
  const content = readText(req.body?.content, 'content');
  await service.update(id, userId, content);
  res.json({ message: 'Comment updated.' });
}

async function findOrCreate(req, res) {
  const result = await service.findOrCreate(commentInput(req.body ?? {}));
  res.status(result.created ? 201 : 200).json(result);
}

async function search(req, res) {
  res.json(await service.search(readText(req.query.word, 'word').trim()));
}

async function newest(req, res) {
  res.json(await service.newest(readId(req.params.postId, 'postId')));
}

async function details(req, res) {
  res.json(await service.details(readId(req.params.id, 'id')));
}

module.exports = { bulkCreate, update, findOrCreate, search, newest, details };
