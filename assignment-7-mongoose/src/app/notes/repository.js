const Note = require('./model');
const User = require('../users/model');

function list(userId, page, limit) {
  return Note.find({ userId }).sort({ createdAt: -1, _id: -1 }).skip((page - 1) * limit).limit(limit);
}

function withUser(userId) {
  return Note.find({ userId }).select('title userId createdAt').populate('userId', 'email -_id');
}

function aggregate(userId, title) {
  const match = { userId };
  if (title !== undefined) {
    const literal = title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    match.title = { $regex: literal, $options: 'i' };
  }
  return Note.aggregate([
    { $match: match },
    { $lookup: { from: User.collection.name, localField: 'userId', foreignField: '_id', as: 'user' } },
    { $unwind: '$user' },
    { $project: { _id: 0, title: 1, userId: 1, createdAt: 1, 'user.name': 1, 'user.email': 1 } }
  ]);
}

module.exports = {
  create: data => Note.create(data),
  findById: id => Note.findById(id),
  findByContent: (userId, content) => Note.findOne({ userId, content }).sort({ createdAt: -1, _id: -1 }),
  update: (filter, data) => Note.findOneAndUpdate(filter, { $set: data }, { returnDocument: 'after', runValidators: true }),
  replace: (filter, data) => Note.findOneAndReplace(filter, data, { returnDocument: 'after', runValidators: true }),
  updateAll: (userId, title) => Note.updateMany({ userId }, { $set: { title } }, { runValidators: true }),
  remove: filter => Note.findOneAndDelete(filter),
  removeAll: userId => Note.deleteMany({ userId }),
  list, withUser, aggregate
};
