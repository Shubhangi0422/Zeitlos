import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';

const Newsletter = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    toast.success('Thank you for subscribing to the ZEITLOS journal.');
    setEmail('');
  };

  return (
    <section className="relative py-36 overflow-hidden bg-black flex items-center justify-center text-center">
      {/* Editorial Background Image with deep parallax overlay */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1920"
          alt="Zeitlos Atelier Narrative Background"
          className="w-full h-full object-cover object-center opacity-30 filter grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0B] via-transparent to-[#0B0B0B]" />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="max-w-3xl mx-auto px-6 z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="space-y-6"
        >
          <span className="text-[10px] tracking-[0.45em] uppercase text-[#D4AF37] mb-2 block font-semibold">
            THE MAISON COMMUNITY
          </span>
          
          <h2 className="font-serif text-3xl md:text-5xl text-white tracking-[0.15em] uppercase">
            THE ATELIER JOURNAL
          </h2>
          
          <div className="w-16 h-[1px] bg-[#D4AF37] mx-auto my-4" />
          
          <p className="text-xs text-[#F8F5F0]/80 tracking-widest max-w-lg mx-auto mb-8 font-light leading-relaxed">
            Subscribe to receive members-only runway invites, exclusive access to private capsule collections, and bespoke lifestyle narratives.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto pt-6">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="YOUR EMAIL ADDRESS"
              className="flex-grow px-5 py-4 text-xs bg-black/80 border border-white/10 text-[#F8F5F0] focus:outline-none focus:border-[#D4AF37] transition-all duration-300 font-light rounded-none placeholder:text-white/20 tracking-widest"
              required
            />
            <button
              type="submit"
              className="px-10 py-4 bg-[#D4AF37] hover:bg-white text-black text-[10px] font-semibold tracking-luxury uppercase transition-all duration-500 rounded-none whitespace-nowrap"
            >
              Request Access
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;
