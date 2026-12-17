const service = require('./service');
const { postInput } = require('./dto/post');
const { readId } = require('../../common/validation');

async function create(req, res) {
  await service.create(postInput(req.body ?? {}));
  res.status(201).json({ message: 'Post created successfully.' });
}

async function remove(req, res) {
  await service.remove(readId(req.params.postId, 'postId'), readId(req.body?.userId, 'userId'));
  res.json({ message: 'Post deleted.' });
}

async function details(req, res) {
  res.json(await service.details());
}

async function commentCount(req, res) {
  res.json(await service.commentCount());
}

module.exports = { create, remove, details, commentCount };
