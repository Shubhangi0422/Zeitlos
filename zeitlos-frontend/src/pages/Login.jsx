import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import { Mail, Lock, ArrowRight, Sparkles, ArrowLeft, Eye, EyeOff, ShoppingCart, Percent, Heart, ShieldCheck } from 'lucide-react';
import useAuth from '../hooks/useAuth';
import fashionVideo from '../assets/videos/hero-fashion.mp4';

// Streetwear campaign slides focusing strictly on garments/texturing (no faces, pure streetwear aesthetic)
const campaignSlides = [
  "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=90&w=1200", // black graphic tee back print
  "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=90&w=1200", // white t-shirt cut
  "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=90&w=1200"  // loopback hoodie fabric
];

const Login = () => {
  const { loginUser, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showWrongPasswordModal, setShowWrongPasswordModal] = useState(false);
  const [showForgotPasswordModal, setShowForgotPasswordModal] = useState(false);
  const [modalMessage, setModalMessage] = useState('');

  // Experience visual states: 'loading' -> 'experience' -> 'login'
  const [appLoading, setAppLoading] = useState(true);
  const [view, setView] = useState('experience'); 
  const [videoError, setVideoError] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);

  // Carousel ref and scroll loop
  const carouselRef = useRef(null);
  const [activeItem, setActiveItem] = useState(0);

  const redirectPath = location.state?.from?.pathname || '/';

  // If already authenticated, redirect
  useEffect(() => {
    if (user) {
      if (user.role === 'ADMIN') {
        navigate('/admin', { replace: true });
      } else {
        navigate(redirectPath, { replace: true });
      }
    }
  }, [user, navigate, redirectPath]);

  // Loader duration timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setAppLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  // Ken-Burns slideshow timer fallback
  useEffect(() => {
    if (videoError || view === 'experience') {
      const slideInterval = setInterval(() => {
        setSlideIndex((prev) => (prev + 1) % campaignSlides.length);
      }, 6000);
      return () => clearInterval(slideInterval);
    }
  }, [videoError, view]);

  // Auto-scrolling collection carousel loop
  useEffect(() => {
    if (view === 'experience' && !appLoading) {
      const scrollInterval = setInterval(() => {
        setActiveItem((prev) => (prev + 1) % 4);
      }, 3500);
      return () => clearInterval(scrollInterval);
    }
  }, [view, appLoading]);

  // Scroll active item index selector
  useEffect(() => {
    if (carouselRef.current) {
      const card = carouselRef.current.children[activeItem];
      if (card) {
        carouselRef.current.scrollTo({
          left: card.offsetLeft - 32,
          behavior: 'smooth'
        });
      }
    }
  }, [activeItem]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return;

    setLoading(true);
    try {
      await loginUser(email, password);
      toast.success('Welcome back to ZEITLOS');
    } catch (err) {
      const errMsg = err.response?.data?.message || 'Invalid email or password. Please verify and try again.';
      setModalMessage(errMsg);
      setShowWrongPasswordModal(true);
      toast.error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = () => {
    toast.info('Google authentication stream initiating...');
  };

  const handleForgotPassword = () => {
    navigate('/forgot-password', { state: { email } });
  };

  // Garment visual collection mapping
  const featuredProducts = [
    { 
      name: "Black Oversized Tee", 
      price: "$45.00", 
      image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=500",
      badge: "ONLY 250 PIECES",
      specs: "240GSM Heavy Cotton &bull; Vintage Wash"
    },
    { 
      name: "Tokyo Graphic Tee", 
      price: "$48.00", 
      image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=500",
      badge: "LIMITED DROP",
      specs: "Silkscreen Print &bull; Boxy Silhouette"
    },
    { 
      name: "Vintage Hoodie", 
      price: "$85.00", 
      image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=500",
      badge: "EXCLUSIVE DROP",
      specs: "400GSM Terry Cotton &bull; Ribbed Panels"
    },
    { 
      name: "Urban Cargo Tee", 
      price: "$50.00", 
      image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=500",
      badge: "ONLY 250 PIECES",
      specs: "Utility Cargo Pockets &bull; Drop Shoulder"
    }
  ];

  return (
    <div className="min-h-screen w-full bg-zeitlos-cream text-zeitlos-black font-sans relative overflow-hidden flex items-center justify-center">
      
      {/* 1. LUXURY TYPOGRAPHY LOADING OVERLAY */}
      <AnimatePresence>
        {appLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="fixed inset-0 z-[99] flex flex-col items-center justify-center bg-[#F8F7F4]"
          >
            <motion.div
              initial={{ letterSpacing: "0.15em", opacity: 0 }}
              animate={{ letterSpacing: "0.3em", opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="font-sans text-4xl md:text-5xl font-black text-[#111111] uppercase tracking-[0.3em] leading-none"
            >
              ZEITLOS
            </motion.div>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "120px" }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="h-[1.5px] bg-[#D4AF37] mt-5"
            />
            <span className="text-[9px] tracking-[0.35em] text-[#7A7A7A] uppercase mt-4 font-bold">
              EXCLUSIVE DROP EXPERIENCE
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. EXCLUSIVE STREETWEAR DROP EXPERIENCE WELCOME SCREEN */}
      {view === 'experience' && !appLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full min-h-screen flex flex-col lg:flex-row"
        >
          {/* LEFT SIDE: Cinematic Product Campaign Visual */}
          <div className="lg:w-1/2 relative bg-zeitlos-black flex flex-col justify-between p-8 lg:p-16 text-white min-h-[45vh] lg:min-h-screen">
            
            {/* Ambient vignette layers */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/75 z-10" />

            {/* Video or slideshow background engine */}
            <div className="absolute inset-0 w-full h-full overflow-hidden">
              {!videoError ? (
                <video
                  src={fashionVideo}
                  autoPlay
                  loop
                  muted
                  playsInline
                  onError={() => setVideoError(true)}
                  className="w-full h-full object-cover filter brightness-[70%] grayscale-[10%]"
                />
              ) : (
                <div className="relative w-full h-full">
                  {campaignSlides.map((slide, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ 
                        opacity: idx === slideIndex ? 1 : 0,
                        scale: idx === slideIndex ? 1 : 1.05
                      }}
                      transition={{ opacity: { duration: 1.5 }, scale: { duration: 7, ease: "linear" } }}
                      className="absolute inset-0 w-full h-full"
                    >
                      <img 
                        src={slide} 
                        alt="Product visual loop" 
                        className="w-full h-full object-cover filter brightness-[65%]"
                      />
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Brand credentials - top */}
            <div className="flex justify-between items-start z-20">
              <div className="flex flex-col">
                <span className="font-sans text-2xl tracking-[0.25em] font-black text-white leading-none">
                  ZEITLOS
                </span>
                <span className="text-[8px] tracking-[0.45em] text-[#D4AF37] uppercase mt-1.5 font-bold">
                  STREETWEAR ATELIER
                </span>
              </div>
              
              <div className="bg-[#D4AF37] text-zeitlos-black px-3 py-1 text-[7.5px] tracking-widest font-black uppercase">
                DROP 01 ACTIVE
              </div>
            </div>

            {/* Cinematic details - bottom */}
            <div className="z-20 space-y-6 pt-16 lg:pt-0">
              <div className="space-y-2.5">
                <div className="inline-flex items-center space-x-2 border border-white/20 px-3.5 py-1 text-[8.5px] tracking-widest uppercase font-black">
                  <Sparkles size={10} className="text-[#D4AF37]" />
                  <span>DROP ONE EXCLUSIVITY</span>
                </div>
                <h1 className="font-sans text-4xl sm:text-5xl lg:text-6.5xl font-black uppercase tracking-wide leading-none">
                  LIMITED STREETWEAR<br />
                  <span className="text-[#D4AF37]">COLLECTION</span>
                </h1>
              </div>

              {/* Slogans and statistics */}
              <div className="grid grid-cols-3 gap-6 border-t border-white/10 pt-6">
                <div>
                  <p className="text-xl lg:text-2xl font-black text-white tracking-tight leading-none">12,000+</p>
                  <p className="text-[7.5px] tracking-widest text-white/50 uppercase mt-1 font-bold">CUSTOMERS</p>
                </div>
                <div>
                  <p className="text-xl lg:text-2xl font-black text-[#D4AF37] tracking-tight leading-none">250</p>
                  <p className="text-[7.5px] tracking-widest text-white/50 uppercase mt-1 font-bold">LIMITED DROPS</p>
                </div>
                <div>
                  <p className="text-xl lg:text-2xl font-black text-white tracking-tight leading-none">4.9</p>
                  <p className="text-[7.5px] tracking-widest text-white/50 uppercase mt-1 font-bold">ATELIER RATING</p>
                </div>
              </div>

              <p className="text-[9.5px] tracking-widest text-white/40 uppercase font-black">
                &copy; 2026 ZEITLOS CO. &bull; PREMIUM OVERSIZED ESSENTIALS
              </p>
            </div>

          </div>

          {/* RIGHT SIDE: Featured Collection Showcase Auto Carousel */}
          <div className="lg:w-1/2 bg-[#F8F7F4] p-8 lg:p-16 flex flex-col justify-between min-h-[55vh] lg:min-h-screen">
            
            {/* Header info */}
            <div className="space-y-4 pt-4 lg:pt-0">
              <span className="text-[9px] tracking-[0.45em] text-[#D4AF37] uppercase font-black block">
                EARLY ACCESS CLUB
              </span>
              <h2 className="font-sans text-2xl lg:text-4xl font-black text-zeitlos-black tracking-wide leading-none uppercase">
                DROP ONE APPAREL
              </h2>
              <p className="font-sans text-xs tracking-wider text-zeitlos-black/60 font-semibold max-w-lg leading-relaxed uppercase">
                Premium oversized essentials crafted for everyday icons. Only 250 pieces available per drop. Weekly new arrivals.
              </p>
            </div>

            {/* Auto-scrolling collection carousel */}
            <div className="my-10 relative overflow-hidden py-4 border-y border-zeitlos-black/5">
              <div 
                ref={carouselRef}
                className="flex space-x-6 overflow-x-auto scrollbar-none snap-x snap-mandatory px-4"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
              >
                {featuredProducts.map((prod, idx) => (
                  <motion.div
                    key={idx}
                    className={`w-64 flex-shrink-0 snap-center bg-white border transition-all duration-300 p-4 relative ${
                      idx === activeItem ? 'border-zeitlos-black scale-102 shadow-lg' : 'border-zeitlos-black/5 opacity-70'
                    }`}
                  >
                    {/* Exclusivity Badge */}
                    <div className="absolute top-6 left-6 z-10 bg-zeitlos-black text-white text-[7px] tracking-widest font-black uppercase px-2 py-0.5">
                      {prod.badge}
                    </div>

                    <div className="aspect-[4/5] bg-[#F8F7F4] overflow-hidden mb-4 relative">
                      <img 
                        src={prod.image} 
                        alt={prod.name} 
                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-103"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <h4 className="text-xs font-black uppercase text-zeitlos-black tracking-wide truncate">
                        {prod.name}
                      </h4>
                      <p className="text-[10px] font-bold text-[#7A7A7A] uppercase leading-none" dangerouslySetInnerHTML={{ __html: prod.specs }} />
                      <div className="flex justify-between items-center pt-2 border-t border-zeitlos-black/5">
                        <span className="text-xs font-black text-zeitlos-black">{prod.price}</span>
                        <span className="text-[7.5px] font-black tracking-widest text-[#D4AF37] uppercase">IN STOCK</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Slider Dots */}
              <div className="flex justify-center space-x-2 mt-6">
                {[...Array(4)].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveItem(i)}
                    className={`h-1.5 transition-all duration-300 rounded-full ${
                      i === activeItem ? 'w-6 bg-zeitlos-black' : 'w-1.5 bg-zeitlos-black/15'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Unique Custom Action buttons */}
            <div className="space-y-4 pt-4 lg:pt-0">
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <motion.button
                  onClick={() => setView('login')}
                  whileHover="hover"
                  className="w-full sm:w-1/2 py-5 bg-zeitlos-black text-white hover:text-zeitlos-black font-black text-[11px] tracking-[0.3em] uppercase transition-colors duration-300 rounded-none shadow-md flex items-center justify-center space-x-3 group relative overflow-hidden"
                >
                  <span className="relative z-10">ENTER STORE</span>
                  <motion.span 
                    variants={{ hover: { x: 5 } }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <ArrowRight size={14} className="text-[#D4AF37] group-hover:text-zeitlos-black relative z-10 transition-colors duration-300" />
                  </motion.span>
                  <span className="absolute inset-0 bg-[#D4AF37] origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] z-0" />
                </motion.button>

                <motion.button
                  onClick={() => navigate('/shop')}
                  whileHover="hover"
                  className="w-full sm:w-1/2 py-5 bg-transparent border-2 border-zeitlos-black text-zeitlos-black hover:text-white font-black text-[11px] tracking-[0.3em] uppercase transition-colors duration-300 rounded-none flex items-center justify-center space-x-3 group relative overflow-hidden"
                >
                  <span className="relative z-10">EXPLORE COLLECTION</span>
                  <span className="absolute inset-0 bg-zeitlos-black origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] z-0" />
                </motion.button>
              </div>

              {/* Badges footer row */}
              <div className="grid grid-cols-2 gap-4 border-t border-zeitlos-black/5 pt-6 text-[8.5px] tracking-widest text-[#7A7A7A] font-black uppercase text-center">
                <div className="flex items-center justify-center space-x-2 border-r border-zeitlos-black/5">
                  <ShieldCheck size={12} className="text-[#D4AF37]" />
                  <span>EARLY ACCESS MEMBERSHIP</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <Sparkles size={12} className="text-[#D4AF37]" />
                  <span>NEW ARRIVALS WEEKLY</span>
                </div>
              </div>
            </div>

          </div>

        </motion.div>
      )}

      {/* 3. SPLIT LOGIN SCREEN (BESIDE TRENDING PRODUCTS) */}
      {view === 'login' && !appLoading && (
        <div className="w-full min-h-screen flex flex-col lg:flex-row">
          
          {/* Floating back trigger */}
          <button
            onClick={() => setView('experience')}
            className="absolute top-6 left-6 z-30 flex items-center space-x-2 bg-white/80 hover:bg-white text-zeitlos-black px-4 py-2 border border-zeitlos-black/5 text-[9px] tracking-widest font-black uppercase transition-all shadow-sm"
          >
            <ArrowLeft size={12} />
            <span>BACK</span>
          </button>

          {/* LEFT COLUMN: Trending products showcase beside Login */}
          <div className="lg:w-1/2 bg-white border-r border-zeitlos-black/5 p-8 lg:p-16 flex flex-col justify-between pt-24 relative overflow-hidden">
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-zeitlos-gold/5 blur-[80px] rounded-full pointer-events-none" />

            <div className="space-y-12">
              <div className="space-y-3">
                <span className="text-[9px] tracking-[0.45em] text-[#D4AF37] uppercase font-black block">
                  TRENDING NOW
                </span>
                <h2 className="font-sans text-3xl md:text-5xl font-black text-zeitlos-black tracking-wide leading-none uppercase">
                  POPULAR IN<br />
                  <span className="gold-gradient-text">THE ATELIER.</span>
                </h2>
                <div className="w-12 h-[2px] bg-zeitlos-black mt-4" />
              </div>

              {/* Renders 3 visual cards for products */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
                {featuredProducts.slice(0, 3).map((prod, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: [0, -6, 0] }}
                    transition={{
                      opacity: { delay: idx * 0.15 },
                      y: { repeat: Infinity, duration: 5, ease: "easeInOut", delay: idx * 0.5 }
                    }}
                    className="bg-zeitlos-cream border border-zeitlos-black/5 overflow-hidden group shadow-sm"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-white">
                      <img src={prod.image} alt={prod.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      <span className="absolute top-2 left-2 z-10 text-[6.5px] font-black tracking-widest bg-zeitlos-black text-white px-2 py-0.5 uppercase">
                        POPULAR
                      </span>
                    </div>
                    <div className="p-3.5 bg-white space-y-1">
                      <h4 className="text-[10px] font-black uppercase text-zeitlos-black truncate">{prod.name}</h4>
                      <p className="text-[10px] font-bold text-[#D4AF37]">{prod.price}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Campaign quote */}
            <div className="border-t border-zeitlos-black/5 pt-8 mt-12">
              <span className="text-[8px] tracking-[0.3em] text-[#7A7A7A] uppercase font-bold block mb-1">
                LIMITED SUPPLY WARNING
              </span>
              <p className="font-sans text-[10px] tracking-wider text-zeitlos-black/70 font-semibold leading-relaxed uppercase">
                Drops are produced in strict quantities of 250 pieces. Once sold out, items will not be restocked under current drops.
              </p>
            </div>

          </div>

          {/* RIGHT COLUMN: Glassmorphism Login Form Panel */}
          <div className="lg:w-1/2 bg-[#F8F7F4] p-8 lg:p-16 flex flex-col justify-center relative pt-24 lg:pt-16">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30vw] h-[30vw] bg-zeitlos-gold/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="w-full max-w-md mx-auto z-10 relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="bg-white/85 backdrop-blur-md border border-zeitlos-black/5 p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.03)] rounded-none"
              >
                <div className="text-center mb-10">
                  <div className="inline-flex items-center space-x-1.5 border border-[#D4AF37]/35 px-3 py-1 rounded-none text-[8.5px] tracking-widest text-[#D4AF37] uppercase font-black mb-4">
                    <Sparkles size={10} className="text-[#D4AF37]" />
                    <span>MEMBER PRIVILEGE PORTAL</span>
                  </div>
                  <h3 className="font-sans font-black text-2.5xl text-zeitlos-black tracking-wide uppercase leading-none mb-2">
                    WELCOME BACK
                  </h3>
                  <p className="text-[10px] tracking-widest text-zeitlos-grey uppercase font-bold">
                    Unlock early access privileges.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Email Input */}
                  <div className="space-y-2">
                    <label className="block text-[9px] tracking-[0.25em] uppercase text-[#7A7A7A] font-black">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-zeitlos-grey" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@domain.com"
                        className="w-full bg-[#F8F7F4]/60 border border-zeitlos-black/10 focus:border-zeitlos-gold text-zeitlos-black text-xs pl-11 pr-4 py-3.5 focus:outline-none focus:bg-white rounded-none transition-all duration-300 font-medium tracking-wide placeholder:text-zeitlos-grey/50"
                        required
                      />
                    </div>
                  </div>

                  {/* Password Input */}
                  <div className="space-y-2">
                    <label className="block text-[9px] tracking-[0.25em] uppercase text-[#7A7A7A] font-black">
                      Password
                    </label>
                    <div className="relative">
                      <Lock size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-zeitlos-grey" />
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-[#F8F7F4]/60 border border-zeitlos-black/10 focus:border-zeitlos-gold text-zeitlos-black text-xs pl-11 pr-12 py-3.5 focus:outline-none focus:bg-white rounded-none transition-all duration-300 font-medium tracking-wide placeholder:text-zeitlos-grey/50"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-zeitlos-grey hover:text-zeitlos-black transition-colors cursor-none"
                      >
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] pt-1 select-none">
                    <label className="flex items-center space-x-2 cursor-none">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="h-3.5 w-3.5 border-zeitlos-black/10 rounded-none checked:bg-zeitlos-black focus:ring-0 accent-zeitlos-black cursor-none"
                      />
                      <span className="text-[#7A7A7A] font-semibold tracking-wide uppercase text-[9px]">Remember Me</span>
                    </label>
                    <button
                      type="button"
                      disabled={!email}
                      onClick={handleForgotPassword}
                      className={`font-black uppercase text-[9px] tracking-wider transition-colors cursor-none ${
                        !email
                          ? 'text-zeitlos-black/35 opacity-40 cursor-not-allowed pointer-events-none'
                          : 'text-zeitlos-black hover:text-[#D4AF37]'
                      }`}
                    >
                      Forgot Password?
                    </button>
                  </div>

                  <div className="space-y-4 pt-3">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 bg-zeitlos-black text-white font-black text-[10px] tracking-[0.25em] uppercase hover:bg-[#D4AF37] hover:text-zeitlos-black transition-all duration-300 rounded-none shadow-md flex items-center justify-center space-x-2"
                    >
                      <span>{loading ? 'AUTHENTICATING...' : 'SIGN IN'}</span>
                      {!loading && <ArrowRight size={14} />}
                    </button>

                    <button
                      type="button"
                      onClick={handleGoogleSignIn}
                      className="w-full py-3.5 border border-zeitlos-black/20 hover:border-zeitlos-black text-zeitlos-black font-black text-[9px] tracking-[0.2em] uppercase bg-transparent transition-all duration-300 rounded-none flex items-center justify-center space-x-2.5"
                    >
                      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                      </svg>
                      <span>CONTINUE WITH GOOGLE</span>
                    </button>
                  </div>

                </form>

                <div className="mt-8 text-center text-[10px] border-t border-zeitlos-black/5 pt-6 text-[#7A7A7A] uppercase font-bold">
                  New drop access?{' '}
                  <Link to="/register" className="text-zeitlos-black hover:text-[#D4AF37] transition-colors underline font-black ml-1">
                    Create Account
                  </Link>
                </div>
              </motion.div>
            </div>

          </div>

        </div>
      )}

      {/* WRONG PASSWORD / ACCESS DENIED MODAL */}
      <AnimatePresence>
        {showWrongPasswordModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="w-full max-w-md bg-white border border-zeitlos-black p-8 md:p-10 text-center relative overflow-hidden"
            >
              {/* Gold Accent Bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-[#D4AF37]" />
              
              {/* Error Icon */}
              <div className="mx-auto w-16 h-16 border border-zeitlos-black/10 flex items-center justify-center bg-[#F8F7F4] mb-6">
                <Lock className="text-[#D4AF37]" size={24} />
              </div>
              
              <h3 className="font-sans font-black text-2.5xl text-zeitlos-black tracking-wider uppercase leading-none mb-3">
                ACCESS DENIED
              </h3>
              
              <p className="text-[10px] tracking-widest text-[#7A7A7A] uppercase font-bold mb-6">
                Security Verification Failed
              </p>
              
              <p className="text-xs text-zeitlos-black/70 tracking-wider font-semibold uppercase leading-relaxed mb-8">
                {modalMessage || "The password you entered is incorrect. Please double check and try again to access the Drop Portal."}
              </p>
              
              <button
                onClick={() => setShowWrongPasswordModal(false)}
                className="w-full py-4 bg-zeitlos-black text-white font-black text-[10px] tracking-[0.25em] uppercase hover:bg-[#D4AF37] hover:text-zeitlos-black transition-all duration-300 rounded-none shadow-md"
              >
                TRY AGAIN
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Login;
