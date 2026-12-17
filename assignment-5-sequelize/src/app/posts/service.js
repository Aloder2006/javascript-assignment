const Post = require('./model');
const repo = require('./repository');
const { postNotFound, notPostOwner } = require('./errors');

async function create(data) {
  await new Post(data).save();
}

async function remove(postId, userId) {
  const post = await Post.findByPk(postId);
  if (!post) throw postNotFound();
  if (post.userId !== userId) throw notPostOwner();
  await post.destroy();
}

module.exports = { create, remove, ...repo };
