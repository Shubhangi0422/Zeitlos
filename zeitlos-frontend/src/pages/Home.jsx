import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Eye, Shirt, ShieldCheck, Truck, CreditCard, Star } from 'lucide-react';
import Hero from '../components/Hero';
import FeaturedCollection from '../components/FeaturedCollection';
import NewArrivals from '../components/NewArrivals';
import Newsletter from '../components/Newsletter';
import { getProducts } from '../services/productService';
import { formatPrice } from '../utils/formatters';

const Home = () => {
  const [bestSellers, setBestSellers] = useState([]);
  const [bestSellersLoading, setBestSellersLoading] = useState(true);
  const carouselRef = useRef(null);

  // Load best sellers (8 items)
  useEffect(() => {
    const fetchBestSellers = async () => {
      try {
        const data = await getProducts({ limit: 8, sort: 'price-asc' }); // alternate sorting fallback
        setBestSellers(data.products || []);
      } catch (err) {
        console.error(err);
      } finally {
        setBestSellersLoading(false);
      }
    };
    fetchBestSellers();
  }, []);

  const scrollCarousel = (direction) => {
    if (carouselRef.current) {
      const { scrollLeft, clientWidth } = carouselRef.current;
      const scrollAmount = clientWidth * 0.75;
      carouselRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  // 10 Pinterest Lookbook items
  const lookbook = [
    { src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=600", category: "Oversized Tee", desc: "Sunny Yellow Drop Shoulder Tee" },
    { src: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=600", category: "Hoodies", desc: "Sand Loopback Terry Hoodie" },
    { src: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=600", category: "Graphic Tee", desc: "Front Tokyo Print White Tee" },
    { src: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=600", category: "Streetwear", desc: "Vintage Oversized Zip Jacket" },
    { src: "https://images.unsplash.com/photo-1554568218-0f1715e72254?auto=format&fit=crop&q=80&w=600", category: "Graphic Tee", desc: "Cyberpunk Back Graphic Tee" },
    { src: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&q=80&w=600", category: "Hoodies", desc: "Streetwear Couple Outfits" },
    { src: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=600", category: "Cargo Collection", desc: "Tactical Multi-Pocket Khaki Jogger" },
    { src: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=600", category: "Sweatshirts", desc: "Midnight Loopback Crew Sweat" },
    { src: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=600", category: "Graphic Tee", desc: "Tokyo Graphic Print Tee" },
    { src: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=600", category: "Oversized Tee", desc: "Heavy Acid Wash Oversized Tee" }
  ];

  // Category navigation list
  const categoriesList = [
    { name: "Oversized Tees", slug: "oversized-tees", img: "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&q=80&w=500" },
    { name: "Graphic Tees", slug: "graphic-tees", img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=500" },
    { name: "Hoodies", slug: "hoodies", img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=500" },
    { name: "Sweatshirts", slug: "sweatshirts", img: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=500" },
    { name: "Cargo Collection", slug: "cargo-collection", img: "https://images.unsplash.com/photo-1517423568366-8b83523034fd?auto=format&fit=crop&q=80&w=500" }
  ];

  // Customer Reviews
  const reviews = [
    { quote: "The oversized tees fit perfectly. The heavy cotton feels premium and has survived multiple washes without shrinking.", author: "Kabir S., Delhi", rating: 5 },
    { quote: "Cargo pants are extremely functional and look very clean. Elasticated cuffs sit nicely over high-top sneakers.", author: "Aryan M., Mumbai", rating: 5 },
    { quote: "Absolute streetwear perfection. Shipping was super fast and sizes are exactly as advertised on Snitch style advisor.", author: "Preeti V., Bangalore", rating: 5 }
  ];

  return (
    <div className="bg-[#F8F7F4] text-[#111111]">

      {/* SECTION 1: Full-Width Hero */}
      <Hero />

      {/* SECTION 2: Trending Collection */}
      <FeaturedCollection />

      {/* SECTION 3: Best Sellers Carousel */}
      <section className="py-28 bg-[#FFFFFF] border-b border-[#111111]/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
            <div>
              <span className="text-[10px] tracking-[0.35em] uppercase text-[#D4AF37] mb-2 block font-bold">
                Atelier Favorites
              </span>
              <h2 className="font-serif text-3xl md:text-5xl text-[#111111] tracking-[0.05em] uppercase font-black">
                BEST SELLERS
              </h2>
              <div className="w-12 h-[2px] bg-[#111111] mt-4" />
            </div>

            {/* Carousel navigation buttons */}
            <div className="flex items-center space-x-3">
              <button
                onClick={() => scrollCarousel('left')}
                className="p-3.5 border border-[#111111]/10 hover:border-[#D4AF37] hover:text-[#D4AF37] text-[#111111] transition-colors bg-white rounded-full shadow-sm"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={() => scrollCarousel('right')}
                className="p-3.5 border border-[#111111]/10 hover:border-[#D4AF37] hover:text-[#D4AF37] text-[#111111] transition-colors bg-white rounded-full shadow-sm"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <div className="relative w-full">
            {bestSellersLoading ? (
              <div className="flex space-x-8">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="w-72 h-96 bg-[#F8F7F4] animate-pulse border border-[#111111]/5" />
                ))}
              </div>
            ) : (
              <div
                ref={carouselRef}
                className="horizontal-runway-container flex space-x-8 overflow-x-auto select-none"
              >
                {bestSellers.map((product) => (
                  <div key={product.id} className="runway-card w-72 flex-shrink-0 group relative bg-[#F8F7F4] border border-[#111111]/5">
                    <Link to={`/products/${product.slug}`} className="block relative w-full pt-[125%] overflow-hidden bg-white">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </Link>
                    <div className="p-5 bg-white">
                      <span className="text-[8px] tracking-[0.2em] uppercase text-[#7A7A7A] block font-bold mb-1">
                        {product.category?.name}
                      </span>
                      <h3 className="font-sans text-xs text-[#111111] font-bold truncate group-hover:text-[#D4AF37] transition-colors">
                        <Link to={`/products/${product.slug}`}>{product.name}</Link>
                      </h3>
                      <div className="flex justify-between items-center mt-3 pt-3 border-t border-[#111111]/5">
                        <span className="text-xs font-bold text-[#111111]">{formatPrice(product.price)}</span>
                        <Link
                          to={`/products/${product.slug}`}
                          className="text-[9px] tracking-widest uppercase text-[#D4AF37] font-bold flex items-center"
                        >
                          <Eye size={12} className="mr-1" />
                          <span>View Detail</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </section>

      {/* SECTION 4: New Arrivals Grid */}
      <NewArrivals />

      {/* SECTION 5: Categories Navigation */}
      <section id="categories" className="py-28 bg-[#F8F7F4] border-b border-[#111111]/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="text-center mb-16 space-y-3">
            <span className="text-[10px] tracking-[0.35em] uppercase text-[#D4AF37] block font-bold">
              Shop By Style
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-[#111111] tracking-[0.05em] uppercase font-black">
              CATEGORIES
            </h2>
            <div className="w-16 h-[2px] bg-[#111111] mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {categoriesList.map((cat, idx) => (
              <Link
                key={idx}
                to={`/products?category=${cat.slug}`}
                className="group relative flex flex-col aspect-[4/5] bg-white border border-[#111111]/5 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale-[20%] group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-5" >
                  <h3 className="font-serif text-xs md:text-sm text-white tracking-[0.1em] uppercase font-bold text-center">
                    {cat.name}
                  </h3>
                  <span className="text-[7px] tracking-[0.2em] text-[#D4AF37] uppercase font-bold text-center mt-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Explore Drop &rarr;
                  </span>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 6: Pinterest-Style Masonry Lookbook */}
      <section id="lookbook" className="py-28 bg-[#FFFFFF] border-b border-[#111111]/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="text-center mb-16 space-y-3">
            <span className="text-[10px] tracking-[0.35em] uppercase text-[#D4AF37] block font-bold">
              Visual Chronicles
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-[#111111] tracking-[0.05em] uppercase font-black">
              FASHION LOOKBOOK
            </h2>
            <div className="w-16 h-[2px] bg-[#111111] mx-auto mt-4" />
          </div>

          {/* Pinterest Columns layout for lookbook */}
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
            {lookbook.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                className="break-inside-avoid relative overflow-hidden bg-[#F8F7F4] border border-[#111111]/5 group shadow-sm hover:shadow-lg transition-shadow duration-500"
              >
                <img
                  src={item.src}
                  alt={item.desc}
                  className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-103"
                  loading="lazy"
                />

                {/* Visual Label hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                  <span className="text-[8px] tracking-[0.2em] uppercase text-[#D4AF37] font-bold mb-1">
                    {item.category}
                  </span>
                  <h4 className="text-[11px] text-white tracking-widest uppercase font-semibold">
                    {item.desc}
                  </h4>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 7: Why ZEITLOS (Balanced Dark Section for Visual Break) */}
      <section id="about" className="py-28 bg-[#111111] text-[#F8F7F4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="text-center mb-16 space-y-3">
            <span className="text-[10px] tracking-[0.45em] uppercase text-[#D4AF37] block font-bold">
              The Brand Standard
            </span>
            <h2 className="font-serif text-3xl md:text-5xl text-white tracking-[0.05em] uppercase font-black">
              WHY ZEITLOS
            </h2>
            <div className="w-12 h-[2px] bg-[#D4AF37] mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {/* Value 1 */}
            <div className="bg-[#1E1E1E] border border-white/5 p-8 text-center space-y-4 rounded-none hover:border-[#D4AF37]/35 transition-colors">
              <Shirt className="mx-auto text-[#D4AF37]" size={28} />
              <h3 className="font-sans text-xs tracking-widest uppercase text-white font-bold">
                Premium Fabric
              </h3>
              <p className="text-[11px] text-[#7A7A7A] leading-relaxed font-light">
                French terry loopback cottons and heavy weights (240GSM to 400GSM) that retain structures after multiple washes.
              </p>
            </div>

            {/* Value 2 */}
            <div className="bg-[#1E1E1E] border border-white/5 p-8 text-center space-y-4 rounded-none hover:border-[#D4AF37]/35 transition-colors">
              <Star className="mx-auto text-[#D4AF37]" size={28} />
              <h3 className="font-sans text-xs tracking-widest uppercase text-white font-bold">
                Trendy Designs
              </h3>
              <p className="text-[11px] text-[#7A7A7A] leading-relaxed font-light">
                Streetwear print patterns curated under a clean aesthetic to reflect your dynamic daily voice.
              </p>
            </div>

            {/* Value 3 */}
            <div className="bg-[#1E1E1E] border border-white/5 p-8 text-center space-y-4 rounded-none hover:border-[#D4AF37]/35 transition-colors">
              <Truck className="mx-auto text-[#D4AF37]" size={28} />
              <h3 className="font-sans text-xs tracking-widest uppercase text-white font-bold">
                Fast Delivery
              </h3>
              <p className="text-[11px] text-[#7A7A7A] leading-relaxed font-light">
                Same-day shipping processing from central ateliers, delivering directly to your doorstep in days.
              </p>
            </div>

            {/* Value 4 */}
            <div className="bg-[#1E1E1E] border border-white/5 p-8 text-center space-y-4 rounded-none hover:border-[#D4AF37]/35 transition-colors">
              <CreditCard className="mx-auto text-[#D4AF37]" size={28} />
              <h3 className="font-sans text-xs tracking-widest uppercase text-white font-bold">
                Secure Payments
              </h3>
              <p className="text-[11px] text-[#7A7A7A] leading-relaxed font-light">
                Integrated encrypted transaction interfaces checking authentication tokens to block credential leaks.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 8: Customer Reviews */}
      <section className="py-28 bg-[#FFFFFF] border-b border-[#111111]/5">
        <div className="max-w-4xl mx-auto px-6 text-center">

          <div className="text-center mb-16 space-y-3">
            <span className="text-[10px] tracking-[0.35em] uppercase text-[#D4AF37] block font-bold">
              Atelier Perspectives
            </span>
            <h2 className="font-serif text-2.5xl md:text-4xl text-[#111111] tracking-[0.05em] uppercase font-black">
              CUSTOMER REVIEWS
            </h2>
            <div className="w-12 h-[2px] bg-[#111111] mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((rev, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-[#F8F7F4] border border-[#111111]/5 p-8 text-center flex flex-col justify-between shadow-xs"
              >
                <div className="flex text-[#D4AF37] justify-center mb-4 space-x-1">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} size={10} className="fill-[#D4AF37]" />
                  ))}
                </div>
                <p className="text-xs text-[#111111]/80 leading-relaxed font-light mb-6 flex-grow">
                  "{rev.quote}"
                </p>
                <h4 className="text-[9px] tracking-[0.2em] uppercase text-[#7A7A7A] font-bold">
                  {rev.author}
                </h4>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 9: Newsletter Subscription */}
      <Newsletter />

    </div>
  );
};

export default Home;
