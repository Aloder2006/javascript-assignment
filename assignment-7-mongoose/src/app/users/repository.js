const User = require('./model');

module.exports = {
  existsByEmail: email => User.exists({ email }),
  findForLogin: email => User.findOne({ email }).select('+password'),
  create: data => User.create(data),
  findById: id => User.findById(id),
  update: (id, data) => User.findByIdAndUpdate(id, { $set: data }, { returnDocument: 'after', runValidators: true }),
  remove: id => User.findByIdAndDelete(id)
};
