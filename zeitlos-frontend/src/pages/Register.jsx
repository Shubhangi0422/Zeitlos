import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import { Mail, Lock, ArrowRight, Sparkles, User, ArrowLeft, ShieldCheck, Eye, EyeOff, Phone } from 'lucide-react';
import useAuth from '../hooks/useAuth';

const Register = () => {
  const { registerUser, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handlePhoneChange = (e) => {
    const val = e.target.value.replace(/\D/g, ''); // Strip non-numeric input
    if (val.length <= 10) {
      setPhoneNumber(val);
    }
  };

  // Experience visual loading state
  const [appLoading, setAppLoading] = useState(true);

  const redirectPath = location.state?.from?.pathname || '/';

  // If already logged in, redirect
  useEffect(() => {
    if (user) {
      navigate(redirectPath, { replace: true });
    }
  }, [user, navigate, redirectPath]);

  // Loading animation duration timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setAppLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fullName || !email || !password || !phoneNumber) return;

    if (phoneNumber.length !== 10) {
      toast.error('Phone number must be exactly 10 digits');
      return;
    }

    if (!/^[6-9]/.test(phoneNumber)) {
      toast.error('Phone number must start with 6, 7, 8, or 9');
      return;
    }

    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    // Split Full Name into firstName and lastName for database compatibility
    const nameParts = fullName.trim().split(/\s+/);
    const firstName = nameParts[0] || '';
    const lastName = nameParts.slice(1).join(' ') || '';

    setLoading(true);
    try {
      await registerUser(email, password, firstName, lastName, phoneNumber);
      toast.success('ZEITLOS account created successfully. Welcome!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  // 3 Featured products for the campaign left panel (matching Login page for visual continuity)
  const featuredProducts = [
    { 
      name: "Black Oversized Tee", 
      price: "$45.00", 
      image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=400",
      badge: "LIMITED DROP"
    },
    { 
      name: "Tokyo Graphic Tee", 
      price: "$48.00", 
      image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=400",
      badge: "TRENDING NOW"
    },
    { 
      name: "Vintage Street Hoodie", 
      price: "$85.00", 
      image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=400",
      badge: "EXCLUSIVE"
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

      {/* 2. SPLIT REGISTRATION EXPERIENCE */}
      {!appLoading && (
        <div className="w-full min-h-screen flex flex-col lg:flex-row">
          
          {/* Back to welcome floating trigger */}
          <Link
            to="/login"
            className="absolute top-6 left-6 z-30 flex items-center space-x-2 bg-white/80 hover:bg-white text-zeitlos-black px-4 py-2 border border-zeitlos-black/5 text-[9px] tracking-widest font-black uppercase transition-all shadow-sm"
          >
            <ArrowLeft size={12} />
            <span>BACK TO WELCOME</span>
          </Link>

          {/* LEFT COLUMN: Luxury Streetwear Campaigns & Products */}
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

              {/* 3 Featured product cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
                {featuredProducts.map((prod, idx) => (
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

          {/* RIGHT COLUMN: Luxury Registration Portal (Glassmorphism Form) */}
          <div className="lg:w-1/2 bg-[#F8F7F4] p-8 lg:p-16 flex flex-col justify-center relative pt-24 lg:pt-16">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30vw] h-[30vw] bg-zeitlos-gold/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="w-full max-w-md mx-auto z-10 relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="bg-white/85 backdrop-blur-md border border-zeitlos-black/5 p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.03)] rounded-none"
              >
                <div className="text-center mb-8">
                  <div className="inline-flex items-center space-x-1.5 border border-[#D4AF37]/35 px-3 py-1 rounded-none text-[8.5px] tracking-widest text-[#D4AF37] uppercase font-black mb-4">
                    <Sparkles size={10} className="text-[#D4AF37]" />
                    <span>CREATE CLUB MEMBERSHIP</span>
                  </div>
                  <h3 className="font-sans font-black text-2.5xl text-zeitlos-black tracking-wide uppercase leading-none mb-2">
                    JOIN ZEITLOS
                  </h3>
                  <p className="text-[10px] tracking-widest text-zeitlos-grey uppercase font-bold">
                    Join early access list for limited drops.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {/* Full Name field */}
                  <div className="space-y-1">
                    <label className="block text-[9px] tracking-[0.25em] uppercase text-[#7A7A7A] font-black">
                      Full Name
                    </label>
                    <div className="relative">
                      <User size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-zeitlos-grey" />
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Karl Lagerfeld"
                        className="w-full bg-[#F8F7F4]/60 border border-zeitlos-black/10 focus:border-zeitlos-gold text-zeitlos-black text-xs pl-11 pr-4 py-3 focus:outline-none focus:bg-white rounded-none transition-all duration-300 font-medium tracking-wide placeholder:text-zeitlos-grey/50"
                        required
                      />
                    </div>
                  </div>

                  {/* Email field */}
                  <div className="space-y-1">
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
                        className="w-full bg-[#F8F7F4]/60 border border-zeitlos-black/10 focus:border-zeitlos-gold text-zeitlos-black text-xs pl-11 pr-4 py-3 focus:outline-none focus:bg-white rounded-none transition-all duration-300 font-medium tracking-wide placeholder:text-zeitlos-grey/50"
                        required
                      />
                    </div>
                  </div>

                  {/* Phone Number Field */}
                  <div className="space-y-1">
                    <label className="block text-[9px] tracking-[0.25em] uppercase text-[#7A7A7A] font-black">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-zeitlos-grey" />
                      <input
                        type="tel"
                        value={phoneNumber}
                        onChange={handlePhoneChange}
                        placeholder="9876543210"
                        className="w-full bg-[#F8F7F4]/60 border border-zeitlos-black/10 focus:border-zeitlos-gold text-zeitlos-black text-xs pl-11 pr-4 py-3 focus:outline-none focus:bg-white rounded-none transition-all duration-300 font-medium tracking-wide placeholder:text-zeitlos-grey/50"
                        required
                      />
                    </div>
                  </div>

                  {/* Password field */}
                  <div className="space-y-1">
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
                        className="w-full bg-[#F8F7F4]/60 border border-zeitlos-black/10 focus:border-zeitlos-gold text-zeitlos-black text-xs pl-11 pr-12 py-3 focus:outline-none focus:bg-white rounded-none transition-all duration-300 font-medium tracking-wide placeholder:text-zeitlos-grey/50"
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

                  {/* Confirm Password field */}
                  <div className="space-y-1">
                    <label className="block text-[9px] tracking-[0.25em] uppercase text-[#7A7A7A] font-black">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <Lock size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-zeitlos-grey" />
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-[#F8F7F4]/60 border border-zeitlos-black/10 focus:border-zeitlos-gold text-zeitlos-black text-xs pl-11 pr-12 py-3 focus:outline-none focus:bg-white rounded-none transition-all duration-300 font-medium tracking-wide placeholder:text-zeitlos-grey/50"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-zeitlos-grey hover:text-zeitlos-black transition-colors cursor-none"
                      >
                        {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </button>
                    </div>
                  </div>

                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 bg-zeitlos-black text-white font-black text-[10px] tracking-[0.25em] uppercase hover:bg-[#D4AF37] hover:text-zeitlos-black transition-all duration-300 rounded-none shadow-md flex items-center justify-center space-x-2"
                    >
                      <span>{loading ? 'CREATING MEMBERSHIP ID...' : 'CREATE ACCOUNT'}</span>
                      {!loading && <ArrowRight size={14} />}
                    </button>
                  </div>
                </form>

                <p className="text-[9px] tracking-wide text-center text-[#7A7A7A] uppercase mt-5 leading-normal font-semibold">
                  By joining, you agree to our sustainable drop terms and conditions.
                </p>

                <div className="mt-6 text-center text-[10px] border-t border-zeitlos-black/5 pt-5 text-[#7A7A7A] uppercase font-bold">
                  Already a member?{' '}
                  <Link to="/login" className="text-zeitlos-black hover:text-[#D4AF37] transition-colors underline font-black ml-1">
                    Sign In
                  </Link>
                </div>
              </motion.div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default Register;
