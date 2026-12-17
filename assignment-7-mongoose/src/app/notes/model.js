const mongoose = require('mongoose');

const schema = new mongoose.Schema({
  title: {
    type: String,
    trim: true,
    required: true,
    validate: {
      validator: title => title !== title.toUpperCase() || title === title.toLowerCase(),
      message: 'Title cannot be entirely uppercase'
    }
  },
  content: { type: String, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true, versionKey: false });

schema.index({ userId: 1, createdAt: -1, _id: -1 });

module.exports = mongoose.model('Note', schema);
