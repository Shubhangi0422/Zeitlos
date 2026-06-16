import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import useCart from '../hooks/useCart';
import { formatPrice } from '../utils/formatters';
import * as orderService from '../services/orderService';
import { toast } from 'react-toastify';

const Cart = () => {
  const { cart, loading, updateQuantity, removeFromCart, clearCart, cartTotal } = useCart();
  const navigate = useNavigate();

  // Checkout states
  const [shippingAddress, setShippingAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('CARD'); // CARD or COD
  const [checkingOut, setCheckingOut] = useState(false);

  const handleQtyChange = async (itemId, quantity) => {
    if (quantity < 1) return;
    try {
      await updateQuantity(itemId, quantity);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update quantity');
    }
  };

  const handleRemove = async (itemId) => {
    try {
      await removeFromCart(itemId);
      toast.success('Item removed from cart');
    } catch (err) {
      toast.error('Could not remove item');
    }
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!shippingAddress) {
      toast.warning('Please enter your shipping address');
      return;
    }
    setCheckingOut(true);
    try {
      const order = await orderService.createOrder({
        shippingAddress,
        paymentMethod,
      });
      toast.success(`Order placed successfully! Order Number: ${order.orderNumber}`);
      await clearCart(); // Sync client cart state
      navigate('/orders');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Checkout failed');
    } finally {
      setCheckingOut(false);
    }
  };

  if (loading && cart.items.length === 0) {
    return (
      <div className="py-24 text-center bg-[#F8F7F4] text-[#111111]">
        <p className="text-[#D4AF37] tracking-widest text-xs uppercase animate-pulse">Loading Cart Details...</p>
      </div>
    );
  }

  return (
    <div className="py-24 bg-[#F8F7F4] min-h-screen text-[#111111]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-12">
        
        <h1 className="font-sans font-black text-3xl md:text-5xl text-[#111111] tracking-luxury uppercase mb-12">
          Your Shopping Bag
        </h1>

        {cart.items.length === 0 ? (
          <div className="text-center py-20 border border-[#111111]/5 bg-white shadow-sm rounded-lg">
            <ShoppingBag size={48} className="mx-auto text-[#D4AF37] mb-6" />
            <h3 className="font-sans font-bold text-lg tracking-luxury uppercase text-[#111111] mb-2">
              Your bag is empty
            </h3>
            <p className="text-xs text-[#7A7A7A] mb-8 font-light font-medium">
              Explore our fresh streetwear drops to load your bag.
            </p>
            <Link
              to="/shop"
              className="inline-block px-10 py-4 bg-[#111111] hover:bg-[#D4AF37] hover:text-[#111111] text-white text-xs font-bold tracking-luxury uppercase transition-all rounded-md shadow-md"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Cart Items List */}
            <div className="lg:col-span-2 space-y-6">
              {cart.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-6 bg-white border border-[#111111]/5 p-5 relative shadow-sm rounded-lg"
                >
                  {/* Image */}
                  <div className="w-24 h-24 bg-[#F8F7F4] flex-shrink-0 flex items-center justify-center border border-[#111111]/5 rounded-md overflow-hidden">
                    {item.product.images && item.product.images.length > 0 ? (
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="font-sans font-bold text-[#111111]/20 text-xs">ZEITLOS</span>
                    )}
                  </div>

                  {/* Body details */}
                  <div className="flex-grow">
                    <span className="text-[9px] tracking-luxury uppercase text-[#7A7A7A] font-bold">
                      {item.product.category?.name || 'Streetwear'}
                    </span>
                    <h3 className="font-sans text-xs md:text-sm text-[#111111] font-bold mb-1.5 hover:text-[#D4AF37]">
                      <Link to={`/products/${item.product.slug}`}>{item.product.name}</Link>
                    </h3>
                    <div className="text-xs text-[#111111] font-semibold">
                      {formatPrice(item.product.price)}
                    </div>
                  </div>

                  {/* Quantity selector */}
                  <div className="flex items-center border border-[#111111]/10 bg-[#F8F7F4] mr-6 rounded-md overflow-hidden">
                    <button
                      onClick={() => handleQtyChange(item.id, item.quantity - 1)}
                      className="px-2.5 py-1 text-xs hover:text-[#D4AF37]"
                    >
                      -
                    </button>
                    <span className="px-3 text-xs font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => handleQtyChange(item.id, item.quantity + 1)}
                      className="px-2.5 py-1 text-xs hover:text-[#D4AF37]"
                    >
                      +
                    </button>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => handleRemove(item.id)}
                    className="text-[#7A7A7A] hover:text-red-500 transition-colors p-2"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>

            {/* Checkout Card */}
            <div className="lg:col-span-1">
              <div className="bg-white border border-[#111111]/5 p-6 space-y-6 shadow-sm rounded-lg">
                <h3 className="font-sans font-bold text-base tracking-luxury uppercase text-[#111111] border-b border-[#111111]/5 pb-4">
                  Order Summary
                </h3>

                {/* Subtotals */}
                <div className="space-y-3 text-xs tracking-wide">
                  <div className="flex justify-between text-[#7A7A7A] font-medium">
                    <span>Bag Subtotal</span>
                    <span>{formatPrice(cartTotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#7A7A7A] font-medium">
                    <span>Courier Shipping</span>
                    <span className="text-green-600 font-bold uppercase text-[9px]">Free Delivery</span>
                  </div>
                  <div className="h-[1px] bg-[#111111]/5 my-2" />
                  <div className="flex justify-between text-sm font-bold text-[#111111]">
                    <span>Grand Total</span>
                    <span className="text-[#D4AF37]">{formatPrice(cartTotal)}</span>
                  </div>
                </div>

                {/* Checkout form fields */}
                <form onSubmit={handleCheckout} className="space-y-4 pt-4 border-t border-[#111111]/5">
                  <div>
                    <label className="block text-[10px] tracking-luxury uppercase text-[#7A7A7A] font-bold mb-2">
                      Shipping Address
                    </label>
                    <textarea
                      rows="3"
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      placeholder="Enter full address for delivery..."
                      className="w-full bg-[#F8F7F4] border border-[#111111]/10 text-[#111111] text-xs p-3 focus:outline-none focus:border-[#D4AF37] rounded-md placeholder:text-[#7A7A7A]/50 tracking-wider font-semibold"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-luxury uppercase text-[#7A7A7A] font-bold mb-2">
                      Payment Mode
                    </label>
                    <select
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-full bg-[#F8F7F4] border border-[#111111]/10 text-black text-xs px-3 py-2.5 focus:outline-none focus:border-[#D4AF37] rounded-md font-bold"
                    >
                      <option value="CARD">Credit Card / UPI Mock</option>
                      <option value="COD">Cash On Delivery (COD)</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={checkingOut}
                    className="w-full flex items-center justify-center gap-2 py-4 bg-[#111111] hover:bg-[#D4AF37] hover:text-[#111111] text-white font-bold text-xs tracking-luxury uppercase transition-all duration-300 rounded-md mt-6 shadow-sm"
                  >
                    <span>{checkingOut ? 'Placing Order...' : 'Submit Order'}</span>
                    <ArrowRight size={12} />
                  </button>
                </form>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default Cart;
