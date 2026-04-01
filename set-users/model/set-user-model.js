const mongoose = require("mongoose");

const usersSchems = new mongoose.Schema(
  {
    userName: { type: String, required: true },
    age: { type: Number, min: 0 },
  },
  { timestamps: true },
);

const usersModel = mongoose.model("Users", usersSchems);

module.exports = usersModel;
