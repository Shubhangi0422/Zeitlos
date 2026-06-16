const prisma = require('../config/db');

// @desc    Get all products with filters
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res, next) => {
  try {
    const { category, search, sort, minPrice, maxPrice, limit = 12, page = 1 } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const take = parseInt(limit);

    // Build filter query
    const where = {};

    if (category) {
      where.category = {
        slug: category,
      };
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = parseFloat(minPrice);
      if (maxPrice) where.price.lte = parseFloat(maxPrice);
    }

    // Sort order
    let orderBy = { createdAt: 'desc' };
    if (sort) {
      if (sort === 'price-asc') orderBy = { price: 'asc' };
      else if (sort === 'price-desc') orderBy = { price: 'desc' };
      else if (sort === 'rating') orderBy = { reviews: { _count: 'desc' } }; // Simplified rating sorting
    }

    const [products, total] = await prisma.$transaction([
      prisma.product.findMany({
        where,
        orderBy,
        skip,
        take,
        include: {
          category: {
            select: { name: true, slug: true },
          },
          reviews: {
            select: { rating: true },
          },
        },
      }),
      prisma.product.count({ where }),
    ]);

    // Format products to include average rating
    const formattedProducts = products.map((product) => {
      const totalReviews = product.reviews.length;
      const avgRating =
        totalReviews > 0
          ? product.reviews.reduce((acc, rev) => acc + rev.rating, 0) / totalReviews
          : 0;

      return {
        ...product,
        rating: avgRating,
        numReviews: totalReviews,
      };
    });

    res.json({
      products: formattedProducts,
      page: parseInt(page),
      pages: Math.ceil(total / take),
      total,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single product by slug
// @route   GET /api/products/:slug
// @access  Public
const getProductBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;

    const product = await prisma.product.findUnique({
      where: { slug },
      include: {
        category: true,
        reviews: {
          include: {
            user: {
              select: { firstName: true, lastName: true },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }

    const totalReviews = product.reviews.length;
    const avgRating =
      totalReviews > 0
        ? product.reviews.reduce((acc, rev) => acc + rev.rating, 0) / totalReviews
        : 0;

    res.json({
      ...product,
      rating: avgRating,
      numReviews: totalReviews,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = async (req, res, next) => {
  try {
    const { name, description, price, images, stock, categoryId } = req.body;

    if (!name || !description || !price || !images || !categoryId) {
      res.status(400);
      throw new Error('Please enter all required fields');
    }

    // Verify category exists in the database
    const categoryExists = await prisma.category.findUnique({
      where: { id: categoryId },
    });

    if (!categoryExists) {
      res.status(400);
      throw new Error('Selected category does not exist in the database');
    }

    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    const productExists = await prisma.product.findUnique({
      where: { slug },
    });

    if (productExists) {
      res.status(400);
      throw new Error('Product with a similar name already exists');
    }

    const product = await prisma.product.create({
      data: {
        name,
        slug,
        description,
        price: parseFloat(price),
        images,
        stock: parseInt(stock) || 0,
        categoryId,
      },
    });

    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
};

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, description, price, images, stock, categoryId } = req.body;

    const product = await prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }

    const dataToUpdate = {};
    if (name) {
      dataToUpdate.name = name;
      dataToUpdate.slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    }
    if (description) dataToUpdate.description = description;
    if (price !== undefined) dataToUpdate.price = parseFloat(price);
    if (images) dataToUpdate.images = images;
    if (stock !== undefined) dataToUpdate.stock = parseInt(stock);
    
    if (categoryId) {
      // Verify category exists in the database
      const categoryExists = await prisma.category.findUnique({
        where: { id: categoryId },
      });

      if (!categoryExists) {
        res.status(400);
        throw new Error('Selected category does not exist in the database');
      }
      dataToUpdate.categoryId = categoryId;
    }

    const updatedProduct = await prisma.product.update({
      where: { id },
      data: dataToUpdate,
    });

    res.json(updatedProduct);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    const product = await prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }

    await prisma.product.delete({
      where: { id },
    });

    res.json({ message: 'Product removed successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProducts,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct,
};
