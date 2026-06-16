import React from 'react';
import ProductCard from './ProductCard';

const ProductGrid = ({ products, loading }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="luxury-card h-96 bg-zeitlos-dark animate-pulse opacity-50 flex flex-col p-5">
            <div className="w-full bg-zeitlos-black h-64 mb-4" />
            <div className="h-4 bg-zeitlos-black w-2/3 mb-2 rounded" />
            <div className="h-4 bg-zeitlos-black w-1/3 mt-auto rounded" />
          </div>
        ))}
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className="text-center py-20 border border-white/5 bg-zeitlos-dark">
        <h3 className="font-serif text-lg tracking-luxury uppercase text-zeitlos-gold mb-2">
          No Creations Found
        </h3>
        <p className="text-xs text-zeitlos-grey tracking-wide">
          Try expanding your filter selections or checking again later.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;
