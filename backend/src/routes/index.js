
const express = require('express');
const postsRoutes = require('./posts');
const usersRoutes = require('./users');
const databaseCheckRoutes = require('./databaseCheck');
const authRoutes = require('./auth');

const router = express.Router();

router.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
  });
});

router.get('/time', (req, res) => {
  res.json({
    currentTime: new Date().toISOString(),
    timestamp: Date.now(),
  });
});

router.use('/posts', postsRoutes);
router.use('/users', usersRoutes);
router.use('/database-check', databaseCheckRoutes);
router.use('/auth', authRoutes);

module.exports = router;
