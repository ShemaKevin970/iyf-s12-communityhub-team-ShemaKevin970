
const express = require('express');
const DatabaseCheck = require('../models/DatabaseCheck');

const router = express.Router();

// Save a test record to MongoDB
router.post('/', async (req, res) => {
  try {
    const record = await DatabaseCheck.create({
      message: 'CommunityHub MongoDB read and write test successful',
    });

    res.status(201).json({
      message: 'Record saved successfully',
      data: record,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Database write failed',
      error: error.message,
    });
  }
});

// Read test records from MongoDB
router.get('/', async (req, res) => {
  try {
    const records = await DatabaseCheck.find().sort({ createdAt: -1 });

    res.status(200).json({
      message: 'Records retrieved successfully',
      count: records.length,
      data: records,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Database read failed',
      error: error.message,
    });
  }
});

module.exports = router;
