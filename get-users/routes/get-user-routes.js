const userController = require("../controller/get-user-controller");
const authController = require("../controller/auth-controller");
const authMiddleware = require("../middleware/auth-middleware");
const usersRouter = require("express").Router();

// Public route - Login to get token
usersRouter.post("/login", authController.loginController);

// Protected route - Get users (requires valid JWT token)
usersRouter.get("/get-users", authMiddleware, userController.getController);

module.exports = usersRouter;
