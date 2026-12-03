
const Comment = require('../models/Comment');
const Post = require('../models/Post');

// GET /api/posts/:id/comments
const getComments = async (req, res, next) => {
  try {
    const post = await Post.findById(req.postId);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found',
      });
    }

    const comments = await Comment.find({ post: post._id })
      .populate('author', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: comments.length,
      data: comments,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/posts/:id/comments
const createComment = async (req, res, next) => {
  try {
    const post = await Post.findById(req.postId);

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Post not found',
      });
    }

    const { text } = req.body;

    if (typeof text !== 'string' || !text.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Comment text is required',
      });
    }

    const comment = await Comment.create({
      post: post._id,
      author: req.user._id,
      text,
    });

    await comment.populate('author', 'name email');

    res.status(201).json({
      success: true,
      message: 'Comment created successfully',
      data: comment,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getComments,
  createComment,
};
