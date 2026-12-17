const { fn, col } = require('sequelize');
const Post = require('./model');

function details() {
  return Post.findAll({
    attributes: ['id', 'title'],
    include: [
      { association: 'user', attributes: ['id', 'name'] },
      { association: 'comments', attributes: ['id', 'content'] }
    ],
    order: [['id', 'ASC'], [{ model: Post.associations.comments.target, as: 'comments' }, 'id', 'ASC']]
  });
}

async function commentCount() {
  const posts = await Post.findAll({
    attributes: ['id', 'title', [fn('COUNT', col('comments.id')), 'commentCount']],
    include: [{ association: 'comments', attributes: [], required: false }],
    group: [col('Post.id'), col('Post.title')],
    order: [[col('Post.id'), 'ASC']],
    raw: true
  });
  return posts.map(post => ({ ...post, commentCount: Number(post.commentCount) }));
}

module.exports = { details, commentCount };
