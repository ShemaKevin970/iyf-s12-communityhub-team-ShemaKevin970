
const mongoose = require('mongoose');

const bodyOf = (req) => req.body ?? {};

const isText = (value, min = 1) =>
  typeof value === 'string' && value.trim().length >= min;

// Validate MongoDB ObjectId
const validateId = (req, res, next) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid post ID',
    });
  }

  req.postId = id;
  next();
};

// Validate new post
const validatePost = (req, res, next) => {
  const { title, content } = bodyOf(req);
  const details = [];

  if (!isText(title, 3)) {
    details.push('Title must be at least 3 characters');
  }

  if (!isText(content, 1)) {
    details.push('Content is required');
  }

  if (details.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      details,
    });
  }

  next();
};

// Validate post updates
const validatePostUpdate = (req, res, next) => {
  const { title, content } = bodyOf(req);
  const details = [];

  if (title === undefined && content === undefined) {
    details.push('Send a title and/or content');
  }

  if (title !== undefined && !isText(title, 3)) {
    details.push('Title must be at least 3 characters');
  }

  if (content !== undefined && !isText(content, 1)) {
    details.push('Content is required');
  }

  if (details.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      details,
    });
  }

  next();
};

module.exports = {
  validateId,
  validatePost,
  validatePostUpdate,
};
