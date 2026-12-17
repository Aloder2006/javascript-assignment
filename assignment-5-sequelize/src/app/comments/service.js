const { Post } = require('../../common/db/models');
const Comment = require('./model');
const repo = require('./repository');
const { postNotFound } = require('../posts/errors');
const { commentNotFound, noComments, noDetails, notCommentOwner } = require('./errors');

async function checkPosts(ids) {
  if (await Post.count({ where: { id: ids } }) !== ids.length) throw postNotFound();
}

async function bulkCreate(comments) {
  await checkPosts([...new Set(comments.map(comment => comment.postId))]);
  await Comment.bulkCreate(comments, { validate: true });
}

async function update(id, userId, content) {
  const comment = await Comment.findByPk(id);
  if (!comment) throw commentNotFound();
  if (comment.userId !== userId) throw notCommentOwner();
  await comment.update({ content });
}

async function findOrCreate(data) {
  await checkPosts([data.postId]);
  const [comment, created] = await Comment.findOrCreate({ where: data });
  return { comment, created };
}

async function search(word) {
  const { count, rows } = await repo.search(word);
  if (!count) throw noComments();
  return { count, comments: rows };
}

async function newest(postId) {
  await checkPosts([postId]);
  return repo.newest(postId);
}

async function details(id) {
  const comment = await repo.details(id);
  if (!comment) throw noDetails();
  return comment;
}

module.exports = { bulkCreate, update, findOrCreate, search, newest, details };
