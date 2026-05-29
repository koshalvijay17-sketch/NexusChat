const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  username: String,
  email: String,
  password: String,
  profilePhoto: {
    type: String,
    default: ""
  }
});

module.exports = mongoose.model("User", UserSchema);