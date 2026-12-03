const express = require('express');
const users = require('../controllers/usersController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Protected profile routes
router.get('/me', protect, users.getMyProfile);
router.put('/me', protect, users.updateMyProfile);

// Public routes
router.get('/', users.getAllUsers);
router.get('/:id/posts', users.getUserPosts);
router.get('/:id', users.getUserById);

module.exports = router;