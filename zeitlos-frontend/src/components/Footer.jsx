import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#111111] border-t border-white/5 pt-24 pb-12 text-[#F8F7F4]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-16 mb-16">
        
        {/* Brand overview */}
        <div className="flex flex-col space-y-6 md:col-span-1">
          <Link to="/" className="flex flex-col">
            <span className="font-serif text-3xl tracking-[0.25em] text-white font-black">ZEITLOS</span>
            <span className="text-[7px] tracking-[0.35em] text-[#D4AF37] uppercase -mt-0.5 font-bold">Streetwear Atelier</span>
          </Link>
          <p className="text-[11px] leading-relaxed text-[#7A7A7A] font-light max-w-xs">
            Youth-focused premium streetwear and casual fashion brand. Oversized cuts, heavy-knits, and bold prints designed for everyday icons.
          </p>
        </div>

        {/* Shop Links */}
        <div>
          <h4 className="text-[10px] font-sans tracking-[0.2em] uppercase text-[#D4AF37] mb-6 font-bold">Collections</h4>
          <ul className="space-y-3.5 text-[11px] text-[#7A7A7A]">
            <li><Link to="/shop" className="hover:text-white transition-colors duration-300 font-light">All Products</Link></li>
            <li><Link to="/shop?category=oversized-tees" className="hover:text-white transition-colors duration-300 font-light">Oversized Tees</Link></li>
            <li><Link to="/shop?category=graphic-tees" className="hover:text-white transition-colors duration-300 font-light">Graphic Tees</Link></li>
            <li><Link to="/shop?category=hoodies" className="hover:text-white transition-colors duration-300 font-light">Hoodies & Sweats</Link></li>
            <li><Link to="/shop?category=cargo-collection" className="hover:text-white transition-colors duration-300 font-light">Cargo Collection</Link></li>
          </ul>
        </div>

        {/* Customer Support */}
        <div>
          <h4 className="text-[10px] font-sans tracking-[0.2em] uppercase text-[#D4AF37] mb-6 font-bold">Help Desk</h4>
          <ul className="space-y-3.5 text-[11px] text-[#7A7A7A]">
            <li><Link to="#" className="hover:text-white transition-colors duration-300 font-light">Track Your Order</Link></li>
            <li><Link to="#" className="hover:text-white transition-colors duration-300 font-light">Returns & Exchanges</Link></li>
            <li><Link to="#" className="hover:text-white transition-colors duration-300 font-light">Size Charts</Link></li>
            <li><Link to="#" className="hover:text-white transition-colors duration-300 font-light">Frequently Asked Questions</Link></li>
          </ul>
        </div>

        {/* Editorial / Brand */}
        <div>
          <h4 className="text-[10px] font-sans tracking-[0.2em] uppercase text-[#D4AF37] mb-6 font-bold">Our Story</h4>
          <ul className="space-y-3.5 text-[11px] text-[#7A7A7A]">
            <li><Link to="/about" className="hover:text-white transition-colors duration-300 font-light">About ZEITLOS</Link></li>
            <li><Link to="#" className="hover:text-white transition-colors duration-300 font-light">Fabric & Craftsmanship</Link></li>
            <li><Link to="#" className="hover:text-white transition-colors duration-300 font-light">Join The Community</Link></li>
            <li><Link to="#" className="hover:text-white transition-colors duration-300 font-light">Sustainability Pledge</Link></li>
          </ul>
        </div>

      </div>

      {/* Large Brand Watermark */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 border-t border-white/5 pt-10 text-center mb-6 overflow-hidden select-none pointer-events-none">
        <h2 className="font-serif text-[12vw] tracking-[0.3em] uppercase leading-none font-black text-white/[0.01]">
          ZEITLOS
        </h2>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center text-[10px] text-[#7A7A7A] border-t border-white/5 pt-8">
        <p className="font-light tracking-wide">&copy; {new Date().getFullYear()} ZEITLOS. All rights reserved.</p>
        <p className="font-sans tracking-[0.15em] text-[#D4AF37] uppercase mt-4 md:mt-0 font-bold">
          "Wear What Defines You."
        </p>
      </div>
    </footer>
  );
};

export default Footer;
