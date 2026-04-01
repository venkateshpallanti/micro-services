const { generateToken } = require("../utils/token-utils");

/**
 * Login controller - Generate JWT token
 * Sample credentials: username: admin, password: admin123
 */
exports.loginController = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Validate input
    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: "Username and password are required",
      });
    }

    // Simple authentication (Replace with DB lookup in production)
    const validUsers = {
      admin: "admin123",
      user: "user123",
    };

    if (validUsers[username] !== password) {
      return res.status(401).json({
        success: false,
        message: "Invalid username or password",
      });
    }

    // Generate token
    const token = generateToken({
      username,
      userId: username,
      role: username === "admin" ? "admin" : "user",
    });

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        username,
        role: username === "admin" ? "admin" : "user",
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Login failed",
      error: error.message,
    });
  }
};
