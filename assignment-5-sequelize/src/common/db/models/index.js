const User = require('./user');
const Post = require('./post');
const Comment = require('./comment');

User.hasMany(Post, { as: 'posts', foreignKey: 'userId', onDelete: 'RESTRICT' });
Post.belongsTo(User, { as: 'user', foreignKey: 'userId' });
User.hasMany(Comment, { as: 'comments', foreignKey: 'userId', onDelete: 'RESTRICT' });
Comment.belongsTo(User, { as: 'user', foreignKey: 'userId' });
Post.hasMany(Comment, { as: 'comments', foreignKey: 'postId', onDelete: 'RESTRICT' });
Comment.belongsTo(Post, { as: 'post', foreignKey: 'postId' });

module.exports = { User, Post, Comment };
