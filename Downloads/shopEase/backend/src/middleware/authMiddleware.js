const jwt = require('jsonwebtoken');
const asyncHandler = require('express-async-handler');
const User = require('../models/User');

const protect = asyncHandler(async (req, res, next) => {
  const auth = req.headers.authorization;
  const token = auth && auth.startsWith('Bearer ') ? auth.split(' ')[1] : null;

  if (!token) {
    res.status(401);
    throw new Error('Not authorized, missing token');
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user) {
      res.status(401);
      throw new Error('Not authorized');
    }
    next();
  } catch (e) {
    res.status(401);
    throw new Error('Not authorized, token failed');
  }
});

const adminOnly = (req, res, next) => {
  if (req.user && req.user.isAdmin) return next();
  res.status(403);
  throw new Error('Admin access only');
};

module.exports = { protect, adminOnly };

