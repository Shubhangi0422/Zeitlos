const express = require('express');
const router = express.Router();
const {
  getWishlist,
  toggleWishlist,
} = require('../controllers/wishlistController');
const { protect } = require('../middleware/auth');

router.use(protect); // Secure all wishlist routes

router.route('/')
  .get(getWishlist);

router.route('/toggle')
  .post(toggleWishlist);

module.exports = router;
