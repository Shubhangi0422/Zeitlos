const prisma = require('../config/db');

// Helper to get or create wishlist
const getOrCreateWishlist = async (userId) => {
  let wishlist = await prisma.wishlist.findUnique({
    where: { userId },
    include: {
      products: {
        include: {
          category: true,
        },
      },
    },
  });

  if (!wishlist) {
    wishlist = await prisma.wishlist.create({
      data: { userId },
      include: {
        products: {
          include: {
            category: true,
          },
        },
      },
    });
  }
  return wishlist;
};

// @desc    Get user's wishlist
// @route   GET /api/wishlist
// @access  Private
const getWishlist = async (req, res, next) => {
  try {
    const wishlist = await getOrCreateWishlist(req.user.id);
    res.json(wishlist);
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle product in wishlist (Add/Remove)
// @route   POST /api/wishlist/toggle
// @access  Private
const toggleWishlist = async (req, res, next) => {
  try {
    const { productId } = req.body;

    if (!productId) {
      res.status(400);
      throw new Error('Product ID is required');
    }

    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }

    const wishlist = await getOrCreateWishlist(req.user.id);

    const isProductInWishlist = wishlist.products.some((p) => p.id === productId);

    let updatedWishlist;
    if (isProductInWishlist) {
      // Remove product
      updatedWishlist = await prisma.wishlist.update({
        where: { id: wishlist.id },
        data: {
          products: {
            disconnect: { id: productId },
          },
        },
        include: {
          products: {
            include: {
              category: true,
            },
          },
        },
      });
    } else {
      // Add product
      updatedWishlist = await prisma.wishlist.update({
        where: { id: wishlist.id },
        data: {
          products: {
            connect: { id: productId },
          },
        },
        include: {
          products: {
            include: {
              category: true,
            },
          },
        },
      });
    }

    res.json(updatedWishlist);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getWishlist,
  toggleWishlist,
};
