const prisma = require('../config/db');

// @desc    Create a product review
// @route   POST /api/reviews
// @access  Private
const createProductReview = async (req, res, next) => {
  try {
    const { productId, rating, comment } = req.body;

    if (!productId || rating === undefined || !comment) {
      res.status(400);
      throw new Error('Please enter rating and comment');
    }

    const numericRating = parseInt(rating);
    if (numericRating < 1 || numericRating > 5) {
      res.status(400);
      throw new Error('Rating must be between 1 and 5');
    }

    // Verify product exists
    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }

    // premium check: check if user purchased the product
    const hasPurchased = await prisma.order.findFirst({
      where: {
        userId: req.user.id,
        status: 'DELIVERED', // Must have been delivered
        items: {
          some: {
            productId: productId,
          },
        },
      },
    });

    if (!hasPurchased) {
      res.status(400);
      throw new Error('You can only review products that have been delivered to you.');
    }

    // Create or update review (Upsert)
    const review = await prisma.review.upsert({
      where: {
        userId_productId: {
          userId: req.user.id,
          productId: productId,
        },
      },
      update: {
        rating: numericRating,
        comment,
      },
      create: {
        userId: req.user.id,
        productId,
        rating: numericRating,
        comment,
      },
    });

    res.status(201).json(review);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all reviews for a product
// @route   GET /api/reviews/product/:productId
// @access  Public
const getProductReviews = async (req, res, next) => {
  try {
    const { productId } = req.params;

    const reviews = await prisma.review.findMany({
      where: { productId },
      include: {
        user: {
          select: { firstName: true, lastName: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json(reviews);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createProductReview,
  getProductReviews,
};
