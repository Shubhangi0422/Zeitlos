import React from 'react';
import { motion } from 'framer-motion';

const Loader = ({ fullPage = false }) => {
  if (!fullPage) {
    return (
      <div className="flex flex-col items-center justify-center py-20 w-full bg-[#0B0B0B]">
        <div className="relative w-12 h-12 flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="w-10 h-10 border border-[#D4AF37]/20 border-t-[#D4AF37] rounded-full"
          />
          <span className="absolute font-serif text-[10px] text-[#D4AF37] tracking-widest uppercase">Z</span>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 bg-[#0B0B0B] z-[9999] flex flex-col items-center justify-center text-center px-6"
    >
      {/* Visual Line Accent */}
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: "80px" }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
        className="h-[1px] bg-[#D4AF37] mb-8"
      />

      {/* Luxury Title */}
      <div className="overflow-hidden mb-3">
        <motion.h1
          initial={{ y: 80 }}
          animate={{ y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-4xl md:text-6xl text-white tracking-[0.25em] font-bold"
        >
          ZEITLOS
        </motion.h1>
      </div>

      <div className="overflow-hidden">
        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 0.6 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-[9px] md:text-xs text-[#F8F5F0] tracking-[0.35em] uppercase font-light"
        >
          Timeless Elegance &bull; Modern Luxury
        </motion.p>
      </div>

      {/* Decorative Gold Bar underneath */}
      <div className="absolute bottom-16 w-32 h-[1px] bg-white/5 overflow-hidden">
        <motion.div
          initial={{ left: "-100%" }}
          animate={{ left: "100%" }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="absolute inset-0 bg-[#D4AF37] w-1/2"
        />
      </div>
    </motion.div>
  );
};

export default Loader;
