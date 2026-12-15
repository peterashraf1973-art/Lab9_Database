const mongoose = require('mongoose');

const PostsSchema = new mongoose.Schema({
  title: String,
  author: String
});

module.exports = mongoose.model('Posts', PostsSchema);