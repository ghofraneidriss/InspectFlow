const express = require('express');
const router = express.Router();
const { createQuote, getQuotes } = require('../controllers/quoteController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, createQuote)
  .get(protect, getQuotes);

module.exports = router;
