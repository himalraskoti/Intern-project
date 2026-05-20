const asyncHandler = require('express-async-handler');
const User = require('../models/User');

// @desc   Get logged in user's profile
// @route  GET /api/users/profile
// @access Private
const getProfile = asyncHandler(async (req, res) => {
  res.json(req.user);
});

// @desc   Update logged in user's profile
// @route  PUT /api/users/profile
// @access Private
const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  user.name = req.body.name ?? user.name;
  user.email = req.body.email ?? user.email;
  if (req.body.password) user.password = req.body.password;

  const updated = await user.save();
  res.json({
    _id: updated._id,
    name: updated.name,
    email: updated.email,
    isAdmin: updated.isAdmin,
  });
});

// @desc   Admin get all users
// @route  GET /api/users
// @access Private/Admin
const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find({}).select('-password').sort({ createdAt: -1 });
  res.json(users);
});

module.exports = { getProfile, updateProfile, getUsers };

