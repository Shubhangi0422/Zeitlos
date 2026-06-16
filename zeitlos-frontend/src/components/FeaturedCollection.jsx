import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getProducts } from '../services/productService';
import ProductCard from './ProductCard';

const FeaturedCollection = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const data = await getProducts({ limit: 6, sort: 'price-desc' }); // Limit 6 items for trending
        setProducts(data.products || []);
      } catch (error) {
        console.error('Error loading featured collection:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <section className="py-28 bg-[#F8F7F4] border-b border-[#111111]/5 relative overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Header Title */}
        <div className="text-center mb-16 space-y-3">
          <span className="text-[10px] tracking-[0.35em] uppercase text-[#D4AF37] block font-bold">
            Most Wanted Apparel
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-[#111111] tracking-[0.05em] uppercase font-black">
            TRENDING COLLECTION
          </h2>
          <div className="w-16 h-[2px] bg-[#111111] mx-auto mt-4" />
        </div>

        {/* Staggered grid lists */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white animate-pulse h-96 border border-[#111111]/5" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <Link
            to="/products"
            className="inline-block border border-[#111111]/20 hover:border-[#D4AF37] hover:text-[#D4AF37] text-[#111111] text-[10px] tracking-luxury uppercase font-bold px-10 py-4 transition-all duration-300"
          >
            Explore All Apparel
          </Link>
        </div>

      </div>
    </section>
  );
};

export default FeaturedCollection;
