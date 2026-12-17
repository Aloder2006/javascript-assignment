const mongoose = require('mongoose');

function connect() {
  return mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/assignment8');
}

module.exports = connect;
