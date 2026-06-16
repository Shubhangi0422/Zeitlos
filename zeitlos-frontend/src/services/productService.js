import api from './api';
import { dummyProducts, getDummyCategories } from '../utils/dummyProducts';

// Helper to filter dummy products on client
const filterDummyProducts = (params = {}) => {
  let list = [...dummyProducts];
  const { category, search, sort, minPrice, maxPrice, page = 1, limit = 12 } = params;

  if (category) {
    list = list.filter((p) => p.category.slug === category);
  }

  if (search) {
    const q = search.toLowerCase();
    list = list.filter((p) => 
      p.name.toLowerCase().includes(q) || 
      p.description.toLowerCase().includes(q)
    );
  }

  if (minPrice) {
    list = list.filter((p) => p.price >= parseFloat(minPrice));
  }

  if (maxPrice) {
    list = list.filter((p) => p.price <= parseFloat(maxPrice));
  }

  // Sort logic
  if (sort === 'price-asc') {
    list.sort((a, b) => a.price - b.price);
  } else if (sort === 'price-desc') {
    list.sort((a, b) => b.price - a.price);
  } else {
    // Default newest (by id)
    list.sort((a, b) => b.id.localeCompare(a.id));
  }

  const total = list.length;
  const take = parseInt(limit);
  const skip = (parseInt(page) - 1) * take;
  const paginatedList = list.slice(skip, skip + take);

  return {
    products: paginatedList,
    page: parseInt(page),
    pages: Math.ceil(total / take),
    total
  };
};

export const getProducts = async (params = {}) => {
  try {
    const response = await api.get('/products', { params });
    // If database is empty, fall back to our premium streetwear dummy products
    if (!response.data || !response.data.products || response.data.products.length === 0) {
      const res = filterDummyProducts(params);
      return {
        ...res,
        products: res.products.map(p => ({ ...p, isDummy: true }))
      };
    }
    return response.data;
  } catch (error) {
    console.warn('API error, falling back to local streetwear mock dataset:', error);
    const res = filterDummyProducts(params);
    return {
      ...res,
      products: res.products.map(p => ({ ...p, isDummy: true }))
    };
  }
};

export const getProductBySlug = async (slug) => {
  try {
    const response = await api.get(`/products/slug/${slug}`);
    return response.data;
  } catch (error) {
    console.warn('API error, retrieving product from local mock dataset:', error);
    const localProduct = dummyProducts.find((p) => p.slug === slug);
    if (!localProduct) throw new Error('Product not found in local catalog');
    return { ...localProduct, isDummy: true };
  }
};

export const getCategories = async () => {
  try {
    const response = await api.get('/categories');
    if (!response.data || response.data.length === 0) {
      return getDummyCategories().map(c => ({ ...c, isDummy: true }));
    }
    return response.data;
  } catch (error) {
    console.warn('API error, retrieving categories from local mock dataset:', error);
    return getDummyCategories().map(c => ({ ...c, isDummy: true }));
  }
};

// Admin Endpoints
export const createProduct = async (productData) => {
  const response = await api.post('/products', productData);
  return response.data;
};

export const updateProduct = async (id, productData) => {
  const response = await api.put(`/products/${id}`, productData);
  return response.data;
};

export const deleteProduct = async (id) => {
  const response = await api.delete(`/products/${id}`);
  return response.data;
};

export const createCategory = async (categoryData) => {
  const response = await api.post('/categories', categoryData);
  return response.data;
};

export const deleteCategory = async (id) => {
  const response = await api.delete(`/categories/${id}`);
  return response.data;
};
