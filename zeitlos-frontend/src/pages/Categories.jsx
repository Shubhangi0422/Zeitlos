import React from 'react';
import { Link } from 'react-router-dom';

const Categories = () => {
  const categoriesList = [
    {
      id: "cat-oversized-tees",
      name: "Oversized Tees",
      slug: "oversized-tees",
      description: "Drop shoulder heavyweight basic tees built for comfort.",
      image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: "cat-graphic-tees",
      name: "Graphic Tees",
      slug: "graphic-tees",
      description: "Artistic prints and retro cyber punk typography.",
      image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: "cat-hoodies",
      name: "Hoodies",
      slug: "hoodies",
      description: "Heavyweight terry cotton hoodies with minimal accents.",
      image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: "cat-sweatshirts",
      name: "Sweatshirts",
      slug: "sweatshirts",
      description: "Ribbed crewnecks and loopback green terry sweats.",
      image: "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a55?auto=format&fit=crop&q=80&w=600"
    },
    {
      id: "cat-cargo-wear",
      name: "Cargo Collection",
      slug: "cargo-collection",
      description: "Tactical utility trousers with buckle locks and canvas loops.",
      image: "https://images.unsplash.com/photo-1517423568366-8b83523034fd?auto=format&fit=crop&q=80&w=600"
    }
  ];

  return (
    <div className="py-24 bg-zeitlos-cream min-h-screen text-zeitlos-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-12">
        <div className="text-center mb-16 space-y-4">
          <span className="text-[10px] tracking-[0.3em] uppercase text-zeitlos-gold font-bold">
            Curated Lines
          </span>
          <h1 className="font-sans font-black text-4xl md:text-6xl text-zeitlos-black tracking-luxury uppercase">
            Shop By Category
          </h1>
          <p className="max-w-md mx-auto text-xs text-zeitlos-grey tracking-wide font-medium">
            Explore our architectural ranges categorized to simplify your street uniform compilation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categoriesList.map((cat) => (
            <Link
              key={cat.id}
              to={`/shop?category=${cat.id}`}
              className="group relative h-96 border border-zeitlos-black/5 overflow-hidden flex flex-col justify-end p-8 shadow-sm hover:shadow-lg transition-all duration-500 rounded-lg"
            >
              <div className="absolute inset-0 bg-[#F8F7F4]">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              </div>

              <div className="relative z-10 space-y-2 text-white">
                <h3 className="font-sans font-black text-2xl uppercase tracking-wide group-hover:text-zeitlos-gold transition-colors">
                  {cat.name}
                </h3>
                <p className="text-[10px] text-zinc-300 font-medium tracking-wide">
                  {cat.description}
                </p>
                <div className="text-[10px] font-bold tracking-luxury uppercase underline pt-2 flex items-center gap-1 group-hover:text-zeitlos-gold transition-colors">
                  Browse Drops
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Categories;
