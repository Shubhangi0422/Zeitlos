import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, ArrowRight, Clock, Sparkles, Plus } from 'lucide-react';

// ─── Ticker Items ──────────────────────────────────────────────────────────────
const TICKER_ITEMS = [
  'Drop One Now Live',
  'Zeitlos Clothing Co.',
  'Limited Pieces Only',
  'Wear What Defines You',
  'Free Shipping Over ₹2,000',
  'New Drop Every Season',
];

// ─── Hotspot Component ─────────────────────────────────────────────────────────
const Hotspot = ({ top, left, label, price, link }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="absolute z-30"
      style={{ top, left }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <button className="relative flex items-center justify-center w-7 h-7 bg-white text-black rounded-full shadow-lg border border-[#D4AF37] focus:outline-none transition-transform duration-300 hover:scale-110">
        <motion.div
          animate={{ scale: [1, 1.4, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute inset-0 bg-[#D4AF37]/20 rounded-full"
        />
        <Plus size={14} className="relative z-10" />
      </button>

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute left-9 -top-5 w-44 p-3 bg-black/85 backdrop-blur-md border border-white/10 rounded-none shadow-2xl text-left"
          >
            <p className="text-[7px] tracking-[0.2em] font-black uppercase text-[#D4AF37] mb-0.5">
              Shop the Look
            </p>
            <p className="text-[10px] font-bold text-white leading-tight uppercase truncate">
              {label}
            </p>
            <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-white/5">
              <span className="text-[9px] font-black text-white/70">{price}</span>
              <Link to={link} className="text-[8px] text-[#D4AF37] flex items-center gap-0.5 hover:underline uppercase font-bold">
                View <ArrowRight size={8} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ─── Ticker Marquee ────────────────────────────────────────────────────────────
const Ticker = () => {
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="overflow-hidden border-t border-b border-white/5 bg-[#090909]">
      <div className="flex w-max animate-ticker gap-16 py-3 px-8">
        {items.map((item, i) => (
          <React.Fragment key={i}>
            <span className="text-[8px] tracking-[0.3em] font-black uppercase text-white/25 whitespace-nowrap flex items-center gap-1.5">
              {i % 2 === 0 && <Sparkles size={8} className="text-[#D4AF37] animate-pulse" />}
              {item}
            </span>
            <span className="text-[#D4AF37] font-black text-[10px] leading-none self-center">•</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

// ─── Countdown Clock ───────────────────────────────────────────────────────────
const INITIAL_SECONDS = 71 * 3600 + 43 * 60 + 17;

const CountdownClock = () => {
  const [total, setTotal] = useState(INITIAL_SECONDS);

  useEffect(() => {
    const id = setInterval(() => setTotal((t) => Math.max(0, t - 1)), 1000);
    return () => clearInterval(id);
  }, []);

  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const pad = (n) => String(n).padStart(2, '0');

  return (
    <div className="grid grid-cols-3 gap-2 text-center p-3 bg-white/[0.02] border border-white/5 rounded-none">
      {[
        { val: pad(h), label: 'HOURS' },
        { val: pad(m), label: 'MINUTES' },
        { val: pad(s), label: 'SECONDS', gold: true },
      ].map(({ val, label, gold }) => (
        <div key={label} className="p-1">
          <span className={`text-xl font-bold tracking-tight block ${gold ? 'text-[#D4AF37]' : 'text-white'}`}>
            {val}
          </span>
          <span className="text-[6px] tracking-widest text-white/30 block mt-0.5">{label}</span>
        </div>
      ))}
    </div>
  );
};

// ─── Main Hero Component ────────────────────────────────────────────────────────
const Hero = () => {
  return (
    <div className="relative w-full min-h-screen bg-[#0d0d0c] font-sans overflow-hidden text-white flex flex-col justify-between">
      
      {/* Decorative ambient color glow meshes */}
      <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-[#D4AF37]/5 blur-[120px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-[#D4AF37]/3 blur-[100px] rounded-full pointer-events-none z-0" />
      
      {/* Giant Background Outline Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[14vw] tracking-[0.1em] font-black uppercase text-white/[0.01] select-none pointer-events-none font-sans whitespace-nowrap z-0">
        ZEITLOS
      </div>

      {/* ─── Main Hero Content Grid ─── */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 px-6 lg:px-12 py-10 lg:py-16 items-center flex-grow max-w-7xl mx-auto w-full">
        
        {/* Left Column: Premium Editorial Typography & Details */}
        <div className="lg:col-span-5 flex flex-col justify-center space-y-8 text-left lg:pr-4">
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2"
          >
            <span className="inline-block w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-ping" />
            <span className="text-[8px] tracking-[0.4em] uppercase text-[#D4AF37] font-black">
              DROP ONE IS ONLINE • LIMITED RUN
            </span>
          </motion.div>

          <div className="space-y-2">
            <h1 className="font-serif text-[42px] sm:text-[56px] lg:text-[48px] xl:text-[56px] font-black leading-[1.05] tracking-wide uppercase text-white">
              Wear What <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-white to-[#D4AF37]">
                Defines You.
              </span>
            </h1>
            <p className="text-[10px] tracking-[0.2em] font-black uppercase text-white/40 pt-1">
              Premium Streetwear For Everyday Icons
            </p>
          </div>

          <p className="text-xs text-white/60 leading-[1.8] max-w-sm font-light">
            Designed with raw cuts, premium heavy cottons, and an uncompromising attitude. 
            Drop One is tailored for those who rewrite the codes of urban luxury.
          </p>

          {/* Floating glassmorphic stats card */}
          <div className="p-5 bg-white/[0.03] backdrop-blur-md border border-white/5 space-y-4 max-w-sm">
            <div className="flex justify-between items-center text-[8px] tracking-[0.2em] uppercase text-white/50">
              <span>Remaining inventory</span>
              <span className="text-[#D4AF37] font-bold">48 / 136 Pieces Left</span>
            </div>
            {/* Custom stock progress indicator */}
            <div className="h-[2px] w-full bg-white/10 relative overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "35%" }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="absolute top-0 left-0 h-full bg-[#D4AF37]" 
              />
            </div>
            
            <CountdownClock />
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <Link to="/shop" className="w-full sm:w-auto">
              <motion.button
                whileHover={{ scale: 1.02, backgroundColor: "#fff", color: "#111" }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto px-10 py-4 text-[9px] tracking-[0.3em] font-black uppercase bg-[#D4AF37] text-black border-none rounded-none flex items-center justify-center gap-2 transition-colors duration-300"
              >
                <ShoppingBag size={12} /> Shop Collection
              </motion.button>
            </Link>
            <Link to="/new-arrivals" className="w-full sm:w-auto">
              <motion.button
                whileHover={{ scale: 1.02, borderColor: "#D4AF37", color: "#D4AF37" }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto px-10 py-4 text-[9px] tracking-[0.3em] font-black uppercase bg-transparent text-white/60 border border-white/15 rounded-none flex items-center justify-center gap-2 transition-colors duration-300"
              >
                Explore Drops <ArrowRight size={12} />
              </motion.button>
            </Link>
          </div>

        </div>

        {/* Right Column: Layered Editorial Image Display with Interactive Hotspots */}
        <div className="lg:col-span-7 flex items-center justify-center relative min-h-[460px] lg:min-h-0 py-8">
          
          {/* Main Portrait Frame with Hotspots */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="relative w-[280px] sm:w-[340px] aspect-[3/4] border border-white/10 bg-[#1e1e1d] p-3 shadow-2xl z-10"
          >
            {/* Interactive Outfit Hotspots */}
            <Hotspot 
              top="25%" 
              left="55%" 
              label="Oversized Heavy Tee - Noir" 
              price="₹2,499" 
              link="/products/oversized-heavy-tee-noir" 
            />
            <Hotspot 
              top="72%" 
              left="45%" 
              label="Tactical Cargo Joggers" 
              price="₹3,299" 
              link="/products/tactical-cargo-joggers-sand" 
            />

            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&q=90&w=1200"
              alt="Zeitlos Drop One lookbook"
              className="w-full h-full object-cover filter brightness-[0.8] contrast-[1.05]"
              loading="eager"
            />
            
            {/* Bottom-left label overlay */}
            <div className="absolute bottom-6 left-6 z-20">
              <span className="inline-block bg-[#D4AF37] text-black text-[7px] tracking-[0.25em] font-black uppercase px-2 py-0.5 mb-1.5">
                Drop 01 / Look 04
              </span>
              <p className="text-[8px] tracking-[0.15em] font-black uppercase text-white">
                Oversized Heavy Tee & Cargo
              </p>
            </div>
          </motion.div>

          {/* Overlapping Background Detail Image Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="hidden sm:block absolute right-4 lg:-right-4 bottom-[-10px] w-[200px] aspect-[3/4] border border-white/5 bg-[#1c1c1b] p-2 shadow-2xl z-0"
          >
            <img
              src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=600"
              alt="Zeitlos streetwear detail"
              className="w-full h-full object-cover filter brightness-75 contrast-110"
              loading="lazy"
            />
          </motion.div>

          {/* Design brackets */}
          <div className="absolute top-0 left-4 w-4 h-4 border-t border-l border-[#D4AF37]/50" />
          <div className="absolute bottom-0 right-4 w-4 h-4 border-b border-r border-[#D4AF37]/50" />
        </div>

      </div>

      {/* ─── Bottom Ticker Marquee ─── */}
      <Ticker />
    </div>
  );
};

export default Hero;
