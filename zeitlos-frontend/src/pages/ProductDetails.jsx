import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingBag, Star, ShieldCheck, ArrowLeft, Maximize2 } from 'lucide-react';
import { getProductBySlug } from '../services/productService';
import { createReview } from '../services/reviewService';
import { formatPrice } from '../utils/formatters';
import useCart from '../hooks/useCart';
import useWishlist from '../hooks/useWishlist';
import useAuth from '../hooks/useAuth';
import Loader from '../components/Loader';
import { toast } from 'react-toastify';
import { motion, AnimatePresence } from 'framer-motion';

const ProductDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [selectedSize, setSelectedSize] = useState('M');
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [fullscreenImage, setFullscreenImage] = useState(false);

  // Review states
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  const fetchProduct = async () => {
    try {
      const data = await getProductBySlug(slug);
      setProduct(data);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load product details');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [slug]);

  if (loading) return <Loader fullPage />;
  if (!product) {
    return (
      <div className="py-32 text-center bg-[#F8F7F4] text-[#111111]">
        <h2 className="font-sans font-black text-2xl text-[#D4AF37] uppercase mb-4">Creation Not Found</h2>
        <Link to="/shop" className="text-xs tracking-luxury text-[#111111] underline">
          Back to Catalog
        </Link>
      </div>
    );
  }

  const liked = isInWishlist(product.id);

  const handleAddToCart = async () => {
    if (!user) {
      toast.info('Please log in to add items to your cart');
      navigate('/login');
      return;
    }
    setAdding(true);
    try {
      await addToCart(product.id, quantity);
      toast.success(`${product.name} (Size: ${selectedSize}) added to cart`);
    } catch (err) {
      toast.error('Could not add to cart');
    } finally {
      setAdding(false);
    }
  };

  const handleWishlistToggle = async () => {
    if (!user) {
      toast.info('Please log in to save items to your wishlist');
      navigate('/login');
      return;
    }
    try {
      await toggleWishlist(product.id);
      toast.success(liked ? 'Removed from wishlist' : 'Added to wishlist');
    } catch (err) {
      toast.error('Failed to update wishlist');
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!comment) return;
    setSubmittingReview(true);
    try {
      await createReview({
        productId: product.id,
        rating,
        comment,
      });
      toast.success('Thank you for your review!');
      setComment('');
      fetchProduct();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not submit review. Note: Reviews require completed product purchase/delivery.');
    } finally {
      setSubmittingReview(false);
    }
  };

  const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#111111] pt-20">
      
      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex items-center justify-between border-b border-[#111111]/5">
        <Link
          to="/shop"
          className="flex items-center space-x-2 text-[10px] tracking-widest uppercase text-[#7A7A7A] hover:text-black transition-colors font-bold"
        >
          <ArrowLeft size={12} />
          <span>Back to Drops</span>
        </Link>
        <span className="text-[9px] tracking-[0.25em] uppercase text-[#D4AF37] font-sans font-bold">
          {product.category?.name || 'Streetwear'}
        </span>
      </div>

      {/* Split-Screen layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100vh-140px)] bg-white border-b border-[#111111]/5">
        
        {/* Left Column: Image Viewer */}
        <div className="lg:col-span-7 border-r border-[#111111]/5 flex flex-col justify-between bg-[#F8F7F4]/50 relative">
          
          <div className="flex-grow flex items-center justify-center p-6 md:p-12 relative group min-h-[400px] lg:min-h-[500px]">
            {product.images && product.images.length > 0 ? (
              <>
                <img
                  src={product.images[activeImageIndex]}
                  alt={product.name}
                  className="w-full h-full max-h-[65vh] object-contain cursor-zoom-in"
                  onClick={() => setFullscreenImage(true)}
                />
                <button
                  onClick={() => setFullscreenImage(true)}
                  className="absolute bottom-6 right-6 p-3 bg-white hover:bg-[#111111] hover:text-white text-[#111111] rounded-full opacity-0 group-hover:opacity-100 transition-opacity border border-[#111111]/10 shadow-sm"
                >
                  <Maximize2 size={16} />
                </button>
              </>
            ) : (
              <span className="font-sans font-black text-[#111111]/20 text-3xl uppercase tracking-widest">ZEITLOS</span>
            )}
          </div>

          {/* Thumbnails */}
          {product.images && product.images.length > 1 && (
            <div className="flex gap-4 p-6 overflow-x-auto border-t border-[#111111]/5 bg-white justify-center">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-16 h-16 flex-shrink-0 border transition-all rounded-md overflow-hidden ${
                    idx === activeImageIndex ? 'border-[#111111] ring-1 ring-[#111111]' : 'border-[#111111]/10'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Garment Specs */}
        <div className="lg:col-span-5 p-8 md:p-12 lg:p-16 flex flex-col justify-center space-y-8 bg-white">
          
          <div className="space-y-4">
            <span className="text-[10px] tracking-[0.4em] uppercase text-[#D4AF37] font-bold block">
              In High Demand
            </span>
            <h1 className="font-sans text-3xl md:text-5xl text-[#111111] tracking-[0.05em] uppercase font-black leading-tight">
              {product.name}
            </h1>

            {/* Stars rating */}
            <div className="flex items-center space-x-2">
              <div className="flex text-[#D4AF37]">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={12}
                    className={i < Math.round(product.rating) ? 'fill-[#D4AF37]' : 'text-[#7A7A7A]'}
                  />
                ))}
              </div>
              <span className="text-[9px] text-[#7A7A7A] uppercase tracking-widest font-semibold">
                ({product.numReviews} review{product.numReviews !== 1 ? 's' : ''})
              </span>
            </div>
          </div>

          {/* Price */}
          <div className="text-2xl font-black text-[#111111] tracking-wider border-b border-[#111111]/5 pb-6">
            {formatPrice(product.price)}
          </div>

          {/* Description */}
          <div className="space-y-4 text-xs md:text-sm text-[#7A7A7A] leading-relaxed font-light font-sans">
            <p className="magazine-dropcap">{product.description}</p>
          </div>

          {/* Streetwear Sizing Selection */}
          <div className="space-y-3 pt-6 border-t border-[#111111]/5">
            <div className="flex justify-between text-[10px] tracking-widest uppercase text-[#7A7A7A] font-bold">
              <span>Select Oversized Sizing</span>
              <span className="underline cursor-pointer hover:text-black">Size Charts</span>
            </div>
            <div className="grid grid-cols-6 gap-3">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`py-3 text-[10px] tracking-widest font-bold uppercase border transition-all rounded-md ${
                    selectedSize === size
                      ? 'border-[#111111] bg-[#111111] text-white'
                      : 'border-[#111111]/10 hover:border-[#111111] text-[#111111]'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity and actions */}
          <div className="space-y-4 pt-6 border-t border-[#111111]/5">
            {product.stock > 0 ? (
              <div className="flex items-center space-x-4 text-[10px] tracking-widest text-[#7A7A7A] uppercase mb-4 font-bold">
                <span>Quantity Selection</span>
                <div className="flex items-center border border-[#111111]/10 bg-[#F8F7F4] rounded-md overflow-hidden">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 py-2 hover:text-[#D4AF37]">-</button>
                  <span className="px-4 text-[#111111] font-bold">{quantity}</span>
                  <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} className="px-3 py-2 hover:text-[#D4AF37]">+</button>
                </div>
                <span>({product.stock} items remaining)</span>
              </div>
            ) : (
              <div className="text-xs text-[#D4AF37] font-bold uppercase tracking-widest mb-4">
                Sold Out (Restocking Soon)
              </div>
            )}

            <div className="flex gap-4">
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0 || adding}
                className="flex-grow flex items-center justify-center gap-3 py-4 bg-[#111111] hover:bg-[#D4AF37] text-white font-bold text-xs tracking-luxury uppercase transition-all duration-500 rounded-md disabled:bg-transparent disabled:border disabled:border-[#111111]/10 disabled:text-[#7A7A7A] disabled:pointer-events-none shadow-sm"
              >
                <ShoppingBag size={14} />
                <span>{adding ? 'Securing Item...' : 'Add To Shopping Bag'}</span>
              </button>
              <button
                onClick={handleWishlistToggle}
                className={`px-5 border transition-all rounded-md flex items-center justify-center ${
                  liked 
                    ? 'border-[#111111] text-[#111111] bg-[#111111]/5' 
                    : 'border-[#111111]/10 hover:border-[#111111] text-[#111111] bg-transparent'
                }`}
              >
                <Heart size={16} className={liked ? 'fill-[#111111]' : ''} />
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* Reviews Section */}
      <div className="py-24 bg-[#F8F7F4] border-t border-[#111111]/5 max-w-7xl mx-auto px-6 lg:px-8">
        <h2 className="font-sans font-black text-2xl md:text-3.5xl text-[#111111] tracking-[0.15em] uppercase mb-12 text-center">
          Client Opinions
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Review Input */}
          <div className="lg:col-span-4 bg-white border border-[#111111]/5 p-8 rounded-lg shadow-sm">
            {user ? (
              <div className="space-y-6">
                <h3 className="font-sans font-bold text-sm tracking-luxury uppercase text-[#D4AF37] flex items-center">
                  <ShieldCheck size={16} className="mr-2" />
                  Evaluate Creation
                </h3>
                <form onSubmit={handleReviewSubmit} className="space-y-5">
                  <div>
                    <label className="block text-[9px] tracking-luxury uppercase text-[#7A7A7A] mb-2 font-bold">
                      Star Assessment
                    </label>
                    <div className="flex text-[#D4AF37] space-x-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          type="button"
                          key={star}
                          onClick={() => setRating(star)}
                          className="hover:scale-110 transition-transform"
                        >
                          <Star size={18} className={star <= rating ? 'fill-[#D4AF37]' : 'text-[#7A7A7A]'} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[9px] tracking-luxury uppercase text-[#7A7A7A] mb-2 font-bold">
                      Written Feedback
                    </label>
                    <textarea
                      rows="4"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Share your experience wearing this garment..."
                      className="w-full bg-[#F8F7F4] border border-[#111111]/10 text-black text-xs p-3 focus:outline-none focus:border-[#D4AF37] rounded-md placeholder:text-black/20 tracking-wider font-semibold"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submittingReview}
                    className="w-full py-3 bg-[#111111] text-white hover:bg-[#D4AF37] font-bold text-[10px] tracking-widest uppercase transition-all rounded-md shadow-md"
                  >
                    {submittingReview ? 'Sending...' : 'Post Review'}
                  </button>
                </form>
              </div>
            ) : (
              <div className="text-center py-6">
                <p className="text-xs text-[#7A7A7A] mb-4">Please log in to submit a review.</p>
                <Link to="/login" className="inline-block px-6 py-2.5 bg-white border border-[#111111]/15 text-[#111111] text-[10px] tracking-widest uppercase font-bold hover:border-[#111111] shadow-md rounded-md">
                  Log In
                </Link>
              </div>
            )}
          </div>

          {/* List reviews */}
          <div className="lg:col-span-8 space-y-8">
            {product.reviews && product.reviews.length > 0 ? (
              <div className="space-y-6">
                {product.reviews.map((rev) => (
                  <div key={rev.id} className="border-b border-[#111111]/5 pb-6">
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-bold text-[#111111]">
                          {rev.user?.firstName} {rev.user?.lastName}
                        </span>
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                        <span className="text-[9px] text-[#7A7A7A] uppercase tracking-widest font-semibold">
                          Verified Buyer
                        </span>
                      </div>
                      <div className="flex text-[#D4AF37]">
                        {[...Array(5)].map((_, idx) => (
                          <Star
                            key={idx}
                            size={10}
                            className={idx < rev.rating ? 'fill-[#D4AF37]' : 'text-[#7A7A7A]'}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-[#7A7A7A] leading-relaxed font-light">
                      {rev.comment}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-xs text-[#7A7A7A] font-light italic bg-white border border-[#111111]/5 shadow-xs">
                No evaluations registered for this creation yet.
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Cinematic Modal */}
      <AnimatePresence>
        {fullscreenImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFullscreenImage(false)}
            className="fixed inset-0 z-50 bg-[#111111]/98 flex items-center justify-center p-6 cursor-zoom-out"
          >
            <img
              src={product.images[activeImageIndex]}
              alt={product.name}
              className="max-w-full max-h-full object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default ProductDetails;
