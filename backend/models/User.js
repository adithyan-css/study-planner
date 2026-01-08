const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  uid: {
    type: String,
    required: true,
    unique: true,
  },
  email: {
    type: String,
    required: true,
  },
  streak: {
    type: Number,
    default: 1,
  },
  lastLoginDate: {
    type: Date,
  },
});

module.exports = mongoose.model("User", userSchema);
