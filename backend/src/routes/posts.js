
const express = require('express');
const posts = require('../controllers/postsController');
const commentsRoutes = require('./comments');
const { protect } = require('../middleware/authMiddleware');

const {
  validateId,
  validatePost,
  validatePostUpdate,
} = require('../middleware/validate');

const router = express.Router({ mergeParams: true });

// Public routes
router.get('/', posts.getAllPosts);
router.get('/:id', validateId, posts.getPostById);

// Protected routes
router.post('/', protect, validatePost, posts.createPost);
router.put('/:id', protect, validateId, validatePostUpdate, posts.updatePost);
router.delete('/:id', protect, validateId, posts.deletePost);

// // Protected like route
router.patch('/:id/like', protect, validateId, posts.likePost);

// Comments routes
router.use('/:id/comments', commentsRoutes);

module.exports = router;
