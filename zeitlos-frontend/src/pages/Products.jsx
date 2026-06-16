import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { getProducts, getCategories } from '../services/productService';
import useAuth from '../hooks/useAuth';
import ProductGrid from '../components/ProductGrid';
import Loader from '../components/Loader';
import { SlidersHorizontal, X, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { user } = useAuth();

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Filter States
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest');
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [page, setPage] = useState(parseInt(searchParams.get('page')) || 1);

  // Sync state with URL params
  useEffect(() => {
    setSearch(searchParams.get('search') || '');
    setCategory(searchParams.get('category') || '');
    setSort(searchParams.get('sort') || 'newest');
    setMinPrice(searchParams.get('minPrice') || '');
    setMaxPrice(searchParams.get('maxPrice') || '');
    setPage(parseInt(searchParams.get('page')) || 1);
  }, [searchParams]);

  // Fetch categories
  useEffect(() => {
    const fetchCats = async () => {
      try {
        const cats = await getCategories();
        setCategories(cats);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCats();
  }, []);

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = {
          limit: 12,
          page,
          sort,
        };
        if (search) params.search = search;
        if (category) params.category = category;
        if (minPrice) params.minPrice = minPrice;
        if (maxPrice) params.maxPrice = maxPrice;

        const data = await getProducts(params);
        setProducts(data.products || []);
        setPages(data.pages || 1);
        setTotal(data.total || 0);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category, search, sort, minPrice, maxPrice, page]);

  const updateFilters = (newFilters) => {
    const nextParams = new URLSearchParams(searchParams);

    Object.keys(newFilters).forEach((key) => {
      const val = newFilters[key];
      if (val === null || val === '') {
        nextParams.delete(key);
      } else {
        nextParams.set(key, val);
      }
    });

    if (!newFilters.page) {
      nextParams.delete('page');
    }

    setSearchParams(nextParams);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    updateFilters({ search });
  };

  const handleClearAll = () => {
    setSearch('');
    setCategory('');
    setSort('newest');
    setMinPrice('');
    setMaxPrice('');
    setSearchParams(new URLSearchParams());
    setSidebarOpen(false);
  };

  return (
    <div className="py-24 bg-[#F8F7F4] min-h-screen text-[#111111]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16">

        {/* Header Block */}
        <div className="border-b border-[#111111]/5 pb-10 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#D4AF37] block font-bold">
              Street Atelier
            </span>
            <h1 className="font-serif text-4xl md:text-5xl text-[#111111] tracking-[0.05em] uppercase font-black">
              THE SHOP
            </h1>
            <p className="text-xs text-[#7A7A7A] tracking-widest font-light">
              Browsing {total} premium streetwear garments
            </p>
          </div>

          {/* Action Toolbar */}
          <div className="flex items-center space-x-4">
            {user && user.role === 'ADMIN' && (
              <Link
                to="/admin"
                className="flex items-center space-x-2 border border-[#D4AF37] hover:bg-[#D4AF37] hover:text-black text-[#D4AF37] text-[10px] tracking-widest uppercase font-bold px-6 py-3.5 bg-black shadow-sm transition-all"
              >
                <span>Add Item</span>
              </Link>
            )}
            <button
              onClick={() => setSidebarOpen(true)}
              className="flex items-center space-x-2 border border-[#111111]/10 hover:border-[#D4AF37] hover:text-[#D4AF37] text-[#111111] text-[10px] tracking-widest uppercase font-bold px-6 py-3.5 bg-white shadow-sm transition-all"
            >
              <SlidersHorizontal size={14} />
              <span>Filters</span>
            </button>

            <select
              value={sort}
              onChange={(e) => updateFilters({ sort: e.target.value })}
              className="bg-white border border-[#111111]/10 text-[#111111] text-[10px] tracking-widest uppercase font-bold px-4 py-3.5 focus:outline-none focus:border-[#D4AF37] shadow-sm rounded-none"
            >
              <option value="newest">Newest Drops</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Horizontal Fast Category Navigation */}
        <div className="flex flex-wrap gap-3 mb-12 border-b border-[#111111]/5 pb-6">
          <button
            onClick={() => updateFilters({ category: '' })}
            className={`px-5 py-2.5 text-[9px] tracking-widest uppercase font-bold transition-all ${!category
                ? 'bg-[#111111] text-white'
                : 'bg-white border border-[#111111]/10 text-[#111111]/80 hover:border-[#111111]'
              }`}
          >
            All Drops
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => updateFilters({ category: cat.slug })}
              className={`px-5 py-2.5 text-[9px] tracking-widest uppercase font-bold transition-all ${category === cat.slug
                  ? 'bg-[#111111] text-white'
                  : 'bg-white border border-[#111111]/10 text-[#111111]/80 hover:border-[#111111]'
                }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Product Grid View */}
        <div className="min-h-[400px]">
          {loading ? (
            <Loader />
          ) : (
            <ProductGrid products={products} />
          )}
        </div>

        {/* Pagination */}
        {pages > 1 && (
          <div className="flex justify-center items-center space-x-6 pt-16 mt-16 border-t border-[#111111]/5">
            <button
              disabled={page <= 1}
              onClick={() => updateFilters({ page: page - 1 })}
              className="px-6 py-3 border border-[#111111]/10 text-[10px] tracking-widest uppercase font-bold text-[#111111] hover:border-[#D4AF37] hover:text-[#D4AF37] bg-white disabled:opacity-20 disabled:pointer-events-none transition-colors"
            >
              Prev Page
            </button>
            <span className="text-[10px] tracking-[0.2em] text-[#7A7A7A] uppercase font-light">
              PAGE {page} OF {pages}
            </span>
            <button
              disabled={page >= pages}
              onClick={() => updateFilters({ page: page + 1 })}
              className="px-6 py-3 border border-[#111111]/10 text-[10px] tracking-widest uppercase font-bold text-[#111111] hover:border-[#D4AF37] hover:text-[#D4AF37] bg-white disabled:opacity-20 disabled:pointer-events-none transition-colors"
            >
              Next Page
            </button>
          </div>
        )}

      </div>

      {/* Modern Filter Sidebar Drawer */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black/20 z-50 pointer-events-auto"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white border-l border-[#111111]/10 z-50 p-8 flex flex-col justify-between shadow-2xl overflow-y-auto"
            >
              <div className="space-y-10">
                <div className="flex justify-between items-center border-b border-[#111111]/5 pb-6">
                  <div>
                    <h3 className="font-serif text-lg tracking-luxury uppercase text-[#111111]">Filter Concierge</h3>
                    <p className="text-[9px] text-[#7A7A7A] uppercase tracking-widest">Adjust catalog options</p>
                  </div>
                  <button onClick={() => setSidebarOpen(false)} className="text-[#111111] hover:text-[#D4AF37]">
                    <X size={20} />
                  </button>
                </div>

                {/* Keyword Search */}
                <div className="space-y-3">
                  <h4 className="text-[10px] font-sans tracking-luxury uppercase text-[#D4AF37] font-bold">Search Keywords</h4>
                  <form onSubmit={handleSearchSubmit} className="flex">
                    <input
                      type="text"
                      placeholder="e.g. Tokyo, Cargo, Hoodie..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="w-full bg-[#F8F7F4] border border-[#111111]/10 text-[#111111] text-xs px-4 py-3 focus:outline-none focus:border-[#D4AF37] rounded-none placeholder:text-[#7A7A7A]/50 tracking-widest font-semibold"
                    />
                    <button
                      type="submit"
                      className="bg-[#111111] hover:bg-[#D4AF37] text-white text-[10px] font-bold px-5 tracking-widest uppercase transition-colors"
                    >
                      Go
                    </button>
                  </form>
                </div>

                {/* Price boundaries */}
                <div className="space-y-4">
                  <h4 className="text-[10px] font-sans tracking-luxury uppercase text-[#D4AF37] font-bold">Price Boundaries</h4>
                  <div className="flex items-center space-x-3">
                    <input
                      type="number"
                      placeholder="Min"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      className="w-full bg-[#F8F7F4] border border-[#111111]/10 text-[#111111] text-xs p-3 focus:outline-none focus:border-[#D4AF37] rounded-none"
                    />
                    <span className="text-[#7A7A7A] text-xs">-</span>
                    <input
                      type="number"
                      placeholder="Max"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      className="w-full bg-[#F8F7F4] border border-[#111111]/10 text-[#111111] text-xs p-3 focus:outline-none focus:border-[#D4AF37] rounded-none"
                    />
                  </div>
                  <button
                    onClick={() => {
                      updateFilters({ minPrice, maxPrice });
                      setSidebarOpen(false);
                    }}
                    className="w-full py-3 bg-[#111111] text-white hover:bg-[#D4AF37] text-[10px] tracking-widest uppercase font-bold transition-colors duration-300"
                  >
                    Apply Price Range
                  </button>
                </div>

              </div>

              {/* Action triggers */}
              <div className="border-t border-[#111111]/5 pt-8 mt-10 flex gap-4">
                <button
                  onClick={handleClearAll}
                  className="flex-grow py-3 border border-[#111111]/10 text-[10px] tracking-widest uppercase font-bold text-[#111111]/50 hover:text-[#D4AF37] transition-colors"
                >
                  Clear Filters
                </button>
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="flex-grow py-3 bg-[#D4AF37] text-black text-[10px] font-bold tracking-widest uppercase hover:bg-[#111111] hover:text-white transition-colors"
                >
                  Close Drawer
                </button>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Products;
