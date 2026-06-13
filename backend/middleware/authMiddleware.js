// Import jsonwebtoken so we can verify JWT tokens
const jwt = require("jsonwebtoken");

// Import User model so we can find the logged-in user
const User = require("../models/User");

// ========================================
// PROTECT ROUTES
// ========================================
const protect = async (req, res, next) => {
  try {
    // Get Authorization header
    const authHeader = req.headers.authorization;

    // Check if token exists
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Not authorized, no token"
      });
    }

    // Extract token
    const token = authHeader.split(" ")[1];

    // Verify token using JWT secret
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // Find user and attach to request
    req.user = await User.findById(decoded.id)
      .select("-password");

    next();

  } catch (error) {
    return res.status(401).json({
      message: "Not authorized, token failed"
    });
  }
};

// ========================================
// ROLE AUTHORIZATION
// ========================================
const authorizeRoles = (...roles) => {
  return (req, res, next) => {

    // Check if user's role is allowed
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Access denied. ${req.user.role} is not allowed.`
      });
    }

    // Continue if role is valid
    next();
  };
};

// Export middleware functions
module.exports = {
  protect,
  authorizeRoles
};