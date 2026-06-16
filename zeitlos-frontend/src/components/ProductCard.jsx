import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import { formatPrice } from '../utils/formatters';
import useCart from '../hooks/useCart';
import useWishlist from '../hooks/useWishlist';
import useAuth from '../hooks/useAuth';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [adding, setAdding] = useState(false);

  const liked = isInWishlist(product.id);

  const handleWishlistToggle = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      toast.info('Please log in to save items to your wishlist.');
      navigate('/login');
      return;
    }
    try {
      await toggleWishlist(product.id);
      toast.success(liked ? 'Removed from wishlist' : 'Added to wishlist');
    } catch (err) {
      toast.error('Error updating wishlist');
    }
  };

  const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      toast.info('Please log in to add items to your cart.');
      navigate('/login');
      return;
    }
    if (product.stock === 0) {
      toast.error('Out of stock');
      return;
    }
    setAdding(true);
    try {
      await addToCart(product.id, 1);
      toast.success(`${product.name} added to cart`);
    } catch (err) {
      toast.error('Could not add to cart');
    } finally {
      setAdding(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="group relative flex flex-col bg-white border border-[#111111]/5 overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)]"
    >
      
      {/* Product Image */}
      <Link 
        to={`/products/${product.slug}`} 
        className="block relative w-full pt-[130%] overflow-hidden bg-[#F8F7F4]"
      >
        {product.images && product.images.length > 0 ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-[#F8F7F4]">
            <span className="font-serif text-[#111111]/10 text-2xl font-bold uppercase tracking-widest">ZEITLOS</span>
          </div>
        )}

        {/* Wishlist Icon */}
        <button
          onClick={handleWishlistToggle}
          className="absolute top-3 right-3 z-20 p-2 rounded-full bg-white text-[#111111] hover:text-[#D4AF37] shadow-md transition-all duration-300 transform translate-y-[-5px] opacity-0 group-hover:opacity-100 group-hover:translate-y-0"
        >
          <Heart size={14} className={liked ? 'fill-[#111111] text-[#111111]' : ''} />
        </button>

        {/* Add to Cart reveal overlay */}
        <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/50 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-between items-center transform translate-y-[15px] group-hover:translate-y-0 transition-transform duration-500">
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0 || adding}
            className="flex items-center space-x-2 bg-[#111111] hover:bg-[#D4AF37] text-white text-[9px] tracking-widest uppercase font-bold px-4 py-2.5 transition-colors duration-300 shadow-md"
          >
            <ShoppingBag size={10} />
            <span>{adding ? 'Adding' : 'Add To Bag'}</span>
          </button>

          <Link
            to={`/products/${product.slug}`}
            className="p-2.5 bg-white text-[#111111] hover:bg-[#111111] hover:text-white rounded-full transition-colors shadow-md"
            title="Quick View"
          >
            <Eye size={12} />
          </Link>
        </div>

        {/* Sold out marker */}
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-white/80 backdrop-blur-xs flex items-center justify-center z-10">
            <span className="text-[9px] tracking-[0.25em] uppercase text-black font-bold border border-black px-4 py-1.5 bg-white">
              Sold Out
            </span>
          </div>
        )}
      </Link>

      {/* Details Container */}
      <div className="p-5 flex flex-col flex-grow relative bg-white">
        {/* Category */}
        <span className="text-[8px] tracking-[0.2em] uppercase text-[#7A7A7A] mb-1 font-bold">
          {product.category?.name || 'Streetwear'}
        </span>

        {/* Name */}
        <h3 className="font-sans text-xs md:text-sm text-[#111111] tracking-wide font-bold mb-3 transition-colors duration-300 group-hover:text-[#D4AF37] truncate">
          <Link to={`/products/${product.slug}`}>{product.name}</Link>
        </h3>

        {/* Pricing */}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-[#111111]/5">
          <span className="text-xs font-bold text-[#111111] tracking-wider">
            {formatPrice(product.price)}
          </span>
          <span className="text-[9px] text-green-600 font-semibold uppercase tracking-wider">
            {product.stock > 0 ? 'In Stock' : 'Out of stock'}
          </span>
        </div>
      </div>

    </motion.div>
  );
};

export default ProductCard;
