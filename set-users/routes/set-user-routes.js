const userController = require("../controller/set-user-controller");
const authController = require("../controller/auth-controller");
const authMiddleware = require("../middleware/auth-middleware");
const usersRouter = require("express").Router();

// Public route - Login to get token
usersRouter.post("/login", authController.loginController);

// Protected route - Set/Create users (requires valid JWT token)
usersRouter.post("/set-user", authMiddleware, userController.setController);

module.exports = usersRouter;
