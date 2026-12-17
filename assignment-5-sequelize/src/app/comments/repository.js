const { where, fn, col, Op } = require('sequelize');
const Comment = require('./model');

function search(word) {
  return Comment.findAndCountAll({
    where: where(fn('INSTR', fn('LOWER', col('content')), fn('LOWER', word)), { [Op.gt]: 0 }),
    order: [['id', 'ASC']]
  });
}

function newest(postId) {
  return Comment.findAll({
    where: { postId },
    attributes: ['id', 'content', 'createdAt'],
    order: [['createdAt', 'DESC'], ['id', 'DESC']],
    limit: 3
  });
}

function details(id) {
  return Comment.findByPk(id, {
    attributes: ['id', 'content'],
    include: [
      { association: 'user', attributes: ['id', 'name', 'email'] },
      { association: 'post', attributes: ['id', 'title', 'content'], required: true }
    ]
  });
}

module.exports = { search, newest, details };
