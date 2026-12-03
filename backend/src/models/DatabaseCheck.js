
const mongoose = require('mongoose');

const databaseCheckSchema = new mongoose.Schema({
  message: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('DatabaseCheck', databaseCheckSchema);
