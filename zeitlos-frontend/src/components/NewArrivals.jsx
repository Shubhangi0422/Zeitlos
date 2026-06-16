import React, { useEffect, useState } from 'react';
import { getProducts } from '../services/productService';
import ProductCard from './ProductCard';

const NewArrivals = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNewArrivals = async () => {
      try {
        const data = await getProducts({ limit: 8, sort: 'newest' }); // Limit 8 items
        setProducts(data.products || []);
      } catch (error) {
        console.error('Error loading new arrivals:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchNewArrivals();
  }, []);

  return (
    <section className="py-28 bg-[#FFFFFF] border-b border-[#111111]/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center mb-16 space-y-3">
          <span className="text-[10px] tracking-[0.35em] uppercase text-[#D4AF37] block font-bold">
            Drop Previews
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-[#111111] tracking-[0.05em] uppercase font-black">
            NEW ARRIVALS
          </h2>
          <div className="w-16 h-[2px] bg-[#111111] mx-auto mt-4" />
        </div>

        {/* Modern 4-column Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-[#F8F7F4] animate-pulse h-96 border border-[#111111]/5" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 lg:gap-10">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

      </div>
    </section>
  );
};

export default NewArrivals;
