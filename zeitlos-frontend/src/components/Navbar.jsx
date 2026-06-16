import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingBag, Heart, User, LogOut, Menu, X, ShieldAlert, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useAuth from '../hooks/useAuth';
import useCart from '../hooks/useCart';
import useWishlist from '../hooks/useWishlist';

const Navbar = () => {
  const { user, logoutUser } = useAuth();
  const { cartCount } = useCart();
  const { wishlist } = useWishlist();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');

  const isHomePage = location.pathname === '/';
  const isDarkHeader = isHomePage && !isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logoutUser();
    setUserDropdownOpen(false);
    navigate('/');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchVal) return;
    navigate(`/shop?search=${encodeURIComponent(searchVal)}`);
    setSearchOpen(false);
    setSearchVal('');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'New Arrivals', path: '/new-arrivals' },
    { name: 'Categories', path: '/categories' },
    { name: 'Lookbook', path: '/lookbook' },
    { name: 'About', path: '/about' }
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ease-in-out border-b ${
          isScrolled 
            ? 'bg-[#F8F7F4]/85 backdrop-blur-lg border-[#111111]/5 py-4 shadow-[0_10px_30px_rgba(0,0,0,0.02)]' 
            : isHomePage 
            ? 'bg-transparent border-transparent py-7' 
            : 'bg-[#F8F7F4]/85 backdrop-blur-lg border-[#111111]/5 py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
             {/* Logo - Left with increased visibility and streetwear weight */}
            <div className="flex-shrink-0">
              <NavLink to="/" className="flex flex-col items-start group">
                <span className={`font-sans text-3xl md:text-[2rem] tracking-[0.22em] font-black transition-colors duration-300 group-hover:text-[#D4AF37] leading-none ${
                  isDarkHeader ? 'text-white' : 'text-[#111111]'
                }`}>
                  ZEITLOS
                </span>
                <span className="text-[8.5px] tracking-[0.45em] text-[#D4AF37] uppercase mt-0.5 font-black">
                  STREETWEAR ATELIER
                </span>
              </NavLink>
            </div>

             {/* Desktop Center Links with increased spacing (space-x-12) */}
            <div className="hidden lg:flex space-x-12 items-center">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `text-[10px] tracking-[0.3em] uppercase font-black transition-all duration-300 relative group py-2.5 ${
                      isActive 
                        ? (isDarkHeader ? 'text-white' : 'text-[#111111]') 
                        : (isDarkHeader ? 'text-white/60 hover:text-white' : 'text-[#111111]/60 hover:text-[#111111]')
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.name}
                      <span className={`absolute -bottom-0.5 left-0 w-full h-[1.5px] bg-[#D4AF37] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`} />
                    </>
                  )}
                </NavLink>
              ))}
            </div>

             {/* Action Buttons - Right with premium styling and micro-animations */}
            <div className="flex items-center space-x-2 md:space-x-3">
              
              {/* Search Toggle */}
              <button
                onClick={() => setSearchOpen(true)}
                className={`relative hover:text-[#D4AF37] p-2.5 rounded-full transition-all duration-300 group ${
                  isDarkHeader ? 'text-white hover:bg-white/5' : 'text-[#111111] hover:bg-[#111111]/5'
                }`}
              >
                <Search size={18} className="transition-transform duration-300 group-hover:scale-110" />
              </button>

              {/* Wishlist */}
              <NavLink
                to="/wishlist"
                className={({ isActive }) =>
                  `relative p-2.5 rounded-full transition-all duration-300 group ${
                    isActive 
                      ? 'text-[#D4AF37]' 
                      : (isDarkHeader ? 'text-white hover:text-[#D4AF37]' : 'text-[#111111] hover:text-[#D4AF37]')
                  } ${isDarkHeader ? 'hover:bg-white/5' : 'hover:bg-[#111111]/5'}`
                }
              >
                <Heart size={18} className={`transition-transform duration-300 group-hover:scale-110 ${wishlist?.products?.length > 0 ? (isDarkHeader ? 'fill-white text-white' : 'fill-[#111111] text-[#111111]') : ''}`} />
                {wishlist?.products?.length > 0 && (
                  <span className={`absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full text-[8px] font-bold scale-90 ${
                    isDarkHeader ? 'bg-white text-black' : 'bg-[#111111] text-white'
                  }`}>
                    {wishlist.products.length}
                  </span>
                )}
              </NavLink>

              {/* Cart */}
              <NavLink
                to="/cart"
                className={({ isActive }) =>
                  `relative p-2.5 rounded-full transition-all duration-300 group ${
                    isActive 
                      ? 'text-[#D4AF37]' 
                      : (isDarkHeader ? 'text-white hover:text-[#D4AF37]' : 'text-[#111111] hover:text-[#D4AF37]')
                  } ${isDarkHeader ? 'hover:bg-white/5' : 'hover:bg-[#111111]/5'}`
                }
              >
                <ShoppingBag size={18} className="transition-transform duration-300 group-hover:scale-110" />
                {cartCount > 0 && (
                  <span className={`absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full text-[8px] font-bold scale-90 ${
                    isDarkHeader ? 'bg-white text-black' : 'bg-[#111111] text-white'
                  }`}>
                    {cartCount}
                  </span>
                )}
              </NavLink>

              {/* Auth details dropdown */}
              <div className="relative">
                {user ? (
                  <>
                    <button
                      onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                      className={`flex items-center hover:text-[#D4AF37] p-2.5 rounded-full transition-all duration-300 group focus:outline-none ${
                        isDarkHeader ? 'text-white hover:bg-white/5' : 'text-[#111111] hover:bg-[#111111]/5'
                      }`}
                    >
                      <User size={18} className="transition-transform duration-300 group-hover:scale-110" />
                    </button>

                    <AnimatePresence>
                      {userDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 15 }}
                          transition={{ duration: 0.2 }}
                          className="absolute right-0 mt-4 w-56 bg-white border border-[#111111]/10 rounded-none shadow-xl py-2 z-50 animate-fade-in"
                        >
                          <div className="px-4 py-2 border-b border-[#111111]/5">
                            <p className="text-[9px] text-[#7A7A7A] uppercase tracking-[0.15em] font-black">Signed in as</p>
                            <p className="text-xs font-black truncate text-[#111111]">
                              {user.firstName} {user.lastName}
                            </p>
                          </div>
                          
                          {user.role === 'ADMIN' && (
                            <NavLink
                              to="/admin"
                              onClick={() => setUserDropdownOpen(false)}
                              className={({ isActive }) =>
                                `flex items-center px-4 py-2.5 text-xs hover:bg-black/5 transition-colors font-black tracking-wide ${
                                  isActive ? 'text-[#D4AF37]' : 'text-[#111111]'
                                }`
                              }
                            >
                              <ShieldAlert size={14} className="mr-2 text-[#D4AF37]" />
                              Admin Dashboard
                            </NavLink>
                          )}

                          <NavLink
                            to="/profile"
                            onClick={() => setUserDropdownOpen(false)}
                            className={({ isActive }) =>
                              `flex items-center px-4 py-2.5 text-xs hover:bg-black/5 transition-colors tracking-wide font-black ${
                                isActive ? 'text-[#D4AF37]' : 'text-[#111111]/90'
                              }`
                            }
                          >
                            <User size={14} className="mr-2" />
                            My Profile
                          </NavLink>

                          <NavLink
                            to="/orders"
                            onClick={() => setUserDropdownOpen(false)}
                            className={({ isActive }) =>
                              `flex items-center px-4 py-2.5 text-xs hover:bg-black/5 transition-colors tracking-wide font-black ${
                                isActive ? 'text-[#D4AF37]' : 'text-[#111111]/90'
                              }`
                            }
                          >
                            <ShoppingBag size={14} className="mr-2" />
                            My Orders
                          </NavLink>

                          <button
                            onClick={handleLogout}
                            className="w-full text-left flex items-center px-4 py-2.5 text-xs text-red-500 hover:bg-black/5 transition-colors border-t border-[#111111]/5 mt-1 tracking-wide font-black"
                          >
                            <LogOut size={14} className="mr-2" />
                            Sign Out
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <NavLink
                    to="/login"
                    className={({ isActive }) =>
                      `relative p-2.5 rounded-full transition-all duration-300 group block ${
                        isActive 
                          ? 'text-[#D4AF37]' 
                          : (isDarkHeader ? 'text-white hover:text-[#D4AF37]' : 'text-[#111111] hover:text-[#D4AF37]')
                      } ${isDarkHeader ? 'hover:bg-white/5' : 'hover:bg-[#111111]/5'}`
                    }
                  >
                    <User size={18} className="transition-transform duration-300 group-hover:scale-110" />
                  </NavLink>
                )}
              </div>

               {/* Mobile trigger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`lg:hidden hover:text-[#D4AF37] p-1.5 transition-colors ${
                  isDarkHeader ? 'text-white' : 'text-[#111111]'
                }`}
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>

            </div>

          </div>
        </div>

        {/* Mobile menu panel */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden border-t border-[#111111]/5 bg-[#FFFFFF] px-6 py-6 space-y-4 overflow-hidden"
            >
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  end={link.path === '/'}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `block text-xs tracking-[0.2em] uppercase py-2 font-bold transition-colors ${
                      isActive ? 'text-[#D4AF37]' : 'text-[#111111]/80 hover:text-[#D4AF37]'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Modern Search overlay drawer */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-0 left-0 w-full bg-[#FFFFFF]/98 backdrop-blur-xl border-b border-[#111111]/10 py-12 px-6 z-50 flex flex-col justify-center items-center shadow-lg"
          >
            <button
              onClick={() => setSearchOpen(false)}
              className="absolute top-6 right-6 text-[#111111] hover:text-[#D4AF37] transition-colors"
            >
              <X size={22} />
            </button>
            <form onSubmit={handleSearchSubmit} className="w-full max-w-2xl text-center space-y-4">
              <label className="block text-[10px] tracking-[0.3em] uppercase text-[#7A7A7A] font-bold">
                Search Streetwear Catalog
              </label>
              <div className="relative border-b border-[#111111]/30 focus-within:border-[#D4AF37] transition-colors">
                <input
                  type="text"
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                  placeholder="e.g. Oversized, Graphic Tees, Cargos..."
                  className="w-full bg-transparent text-[#111111] text-xl text-center py-4 focus:outline-none placeholder:text-[#111111]/25 font-sans tracking-widest font-semibold"
                  autoFocus
                />
                <button type="submit" className="absolute right-0 top-1/2 -translate-y-1/2 text-[#111111] hover:text-[#D4AF37] p-2">
                  <Search size={20} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
