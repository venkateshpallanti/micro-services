const usersController = require("../model/get-user-model");

exports.getController = async (req, res) => {
  try {
    const users = await usersController.find();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json(error);
  }
};
