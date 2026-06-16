import React from 'react';
import { dummyProducts } from '../utils/dummyProducts';
import ProductCard from '../components/ProductCard';

const NewArrivals = () => {
  // Grab a subset of the latest drops for the streetwear brand (e.g., Tokyo Tee, Cyber Punk, Vintage Grey, Olive Cargo)
  const newestProducts = dummyProducts.filter(p => 
    ["dp-5", "dp-6", "dp-10", "dp-12", "dp-14", "dp-17", "dp-19", "dp-20"].includes(p.id)
  );

  return (
    <div className="py-24 bg-zeitlos-cream min-h-screen text-zeitlos-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-12">
        <div className="text-center mb-16 space-y-4">
          <span className="text-[10px] tracking-[0.3em] uppercase text-zeitlos-gold font-bold">
            Fresh Drop / Just In
          </span>
          <h1 className="font-sans font-black text-4xl md:text-6xl text-zeitlos-black tracking-luxury uppercase">
            New Arrivals
          </h1>
          <p className="max-w-md mx-auto text-xs text-zeitlos-grey tracking-wide font-medium">
            Explore the latest structural garments, graphic tees, and utility cargos engineered for the modern streetwear subculture.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {newestProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewArrivals;
