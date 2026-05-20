const router = require('express').Router();
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { getProfile, updateProfile, getUsers } = require('../controllers/userController');

router.route('/profile').get(protect, getProfile).put(protect, updateProfile);

router.get('/', protect, adminOnly, getUsers);

module.exports = router;

