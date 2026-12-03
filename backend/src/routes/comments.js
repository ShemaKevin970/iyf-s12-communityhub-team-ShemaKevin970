const express = require('express');
const comments = require('../controllers/commentsController');
const { protect } = require('../middleware/authMiddleware');
const { validateId } = require('../middleware/validate');

const router = express.Router({ mergeParams: true });

// Public route: Get all comments for a post
router.get('/', validateId, comments.getComments);

// Protected route: Create a comment (login required)
router.post('/', validateId, protect, comments.createComment);

module.exports = router;