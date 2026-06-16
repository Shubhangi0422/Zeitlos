const express = require('express');
const router = express.Router();
const {
  createProductReview,
  getProductReviews,
} = require('../controllers/reviewController');
const { protect } = require('../middleware/auth');

router.route('/')
  .post(protect, createProductReview);

router.route('/product/:productId')
  .get(getProductReviews);

module.exports = router;
