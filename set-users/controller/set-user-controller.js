const usersController = require("../model/set-user-model");

exports.setController = async (req, res) => {
  try {
    const users = await usersController.create(req.body);
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json(error);
  }
};
