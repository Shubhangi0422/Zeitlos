import React from 'react';

const Lookbook = () => {
  const lookbookItems = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=600",
      title: "Drop I: Urban Rebellion",
      subtitle: "Tokyo Skate Culture"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1509551388413-e18d0ac5d495?auto=format&fit=crop&q=80&w=600",
      title: "Drop II: Structural Layers",
      subtitle: "Organic Heavy Loop Terry"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=600",
      title: "Drop III: Tactility & Form",
      subtitle: "Exposed Seams & Mineral Washes"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=600",
      title: "Drop IV: Core Uniform",
      subtitle: "Modular Oversized Essentials"
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=600",
      title: "Drop V: Desert Sand",
      subtitle: "French Terry Earth Collection"
    }
  ];

  return (
    <div className="py-24 bg-zeitlos-cream min-h-screen text-zeitlos-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-12">
        <div className="text-center mb-16 space-y-4">
          <span className="text-[10px] tracking-[0.3em] uppercase text-zeitlos-gold font-bold">
            Editorial Lookbook
          </span>
          <h1 className="font-sans font-black text-4xl md:text-6xl text-zeitlos-black tracking-luxury uppercase">
            ATELIER CAMPAIGN
          </h1>
          <p className="max-w-md mx-auto text-xs text-zeitlos-grey tracking-wide font-medium">
            Visual diaries documenting structural garments in motion across contemporary urban settings.
          </p>
        </div>

        {/* Pinterest-style dynamic grid columns */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {lookbookItems.map((item) => (
            <div
              key={item.id}
              className="break-inside-avoid relative overflow-hidden group border border-zeitlos-black/5 bg-white p-4 shadow-sm hover:shadow-md transition-all duration-300 rounded-lg"
            >
              <div className="overflow-hidden rounded-md bg-zeitlos-cream relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/15 group-hover:bg-black/30 transition-all duration-300" />
              </div>
              <div className="mt-4 space-y-1">
                <h3 className="font-sans font-bold text-sm uppercase text-zeitlos-black tracking-wide">
                  {item.title}
                </h3>
                <p className="text-[10px] text-zeitlos-grey uppercase tracking-wider font-semibold">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Lookbook;
