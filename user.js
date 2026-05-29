const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: String,
  email: String,
  password: String,
  bio: String,
  profilePhoto: String,
  followers: Array,
  following: Array,
});

module.exports = mongoose.model(
  "User",
  userSchema
);