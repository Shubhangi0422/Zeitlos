import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import useWishlist from '../hooks/useWishlist';
import useCart from '../hooks/useCart';
import { formatPrice } from '../utils/formatters';
import { toast } from 'react-toastify';

const Wishlist = () => {
  const { wishlist, toggleWishlist, loading } = useWishlist();
  const { addToCart } = useCart();

  const handleRemove = async (productId) => {
    try {
      await toggleWishlist(productId);
      toast.success('Removed from wishlist');
    } catch (err) {
      toast.error('Failed to remove item');
    }
  };

  const handleAddToCart = async (product) => {
    if (product.stock === 0) {
      toast.error('Product is out of stock');
      return;
    }
    try {
      await addToCart(product.id, 1);
      toast.success(`${product.name} added to cart`);
    } catch (err) {
      toast.error('Could not add to cart');
    }
  };

  if (loading && wishlist.products.length === 0) {
    return (
      <div className="py-24 text-center bg-[#F8F7F4] text-[#111111]">
        <p className="text-[#D4AF37] tracking-widest text-xs uppercase animate-pulse">Loading Wishlist...</p>
      </div>
    );
  }

  return (
    <div className="py-24 bg-[#F8F7F4] text-[#111111] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-12">
        
        <h1 className="font-sans font-black text-3xl md:text-5xl text-[#111111] tracking-luxury uppercase mb-12">
          Your Wishlist
        </h1>

        {wishlist.products.length === 0 ? (
          <div className="text-center py-20 border border-[#111111]/5 bg-white shadow-sm rounded-lg">
            <Heart size={48} className="mx-auto text-[#D4AF37] mb-6" />
            <h3 className="font-sans font-bold text-lg tracking-luxury uppercase text-[#111111] mb-2">
              Your wishlist is empty
            </h3>
            <p className="text-xs text-[#7A7A7A] mb-8 font-light">
              Bookmark trending drops you love to save them here.
            </p>
            <Link
              to="/shop"
              className="inline-block px-10 py-4 bg-[#111111] hover:bg-[#D4AF37] hover:text-[#111111] text-white text-xs font-bold tracking-luxury uppercase transition-all rounded-md shadow-md"
            >
              Explore Drops
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {wishlist.products.map((product) => (
              <div
                key={product.id}
                className="bg-white border border-[#111111]/5 flex flex-col h-full overflow-hidden relative shadow-sm hover:shadow-md transition-shadow duration-300 rounded-lg"
              >
                {/* Image */}
                <Link to={`/products/${product.slug}`} className="block w-full pt-[80%] relative bg-[#F8F7F4]">
                  {product.images && product.images.length > 0 ? (
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-[#F8F7F4]">
                      <span className="font-sans font-black text-[#111111]/20 text-3xl">ZT</span>
                    </div>
                  )}
                </Link>

                {/* Body */}
                <div className="p-6 flex flex-col flex-grow bg-white">
                  <span className="text-[8px] tracking-luxury uppercase text-[#7A7A7A] mb-1 font-bold">
                    {product.category?.name || 'Streetwear'}
                  </span>
                  
                  <h3 className="font-sans text-sm md:text-base text-[#111111] tracking-wide mb-2 hover:text-[#D4AF37] font-bold truncate">
                    <Link to={`/products/${product.slug}`}>{product.name}</Link>
                  </h3>
                  
                  <div className="text-xs text-[#111111] font-semibold mb-6">
                    {formatPrice(product.price)}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 mt-auto pt-4 border-t border-[#111111]/5">
                    <button
                      onClick={() => handleAddToCart(product)}
                      disabled={product.stock === 0}
                      className="flex-grow flex items-center justify-center gap-2 py-3 bg-[#111111] hover:bg-[#D4AF37] hover:text-[#111111] text-white font-bold text-[10px] tracking-luxury uppercase transition-colors rounded-md disabled:bg-[#F8F7F4] disabled:text-[#7A7A7A]"
                    >
                      <ShoppingBag size={12} />
                      <span>{product.stock === 0 ? 'Out of Stock' : 'Add to Bag'}</span>
                    </button>
                    
                    <button
                      onClick={() => handleRemove(product.id)}
                      className="px-3 border border-[#111111]/10 text-[#7A7A7A] hover:text-red-500 hover:border-red-500/30 transition-colors rounded-md bg-[#F8F7F4]/40"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default Wishlist;
