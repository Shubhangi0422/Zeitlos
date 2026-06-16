import React, { useEffect, useState } from 'react';
import { getMyOrders } from '../services/orderService';
import { formatPrice, formatDate } from '../utils/formatters';
import Loader from '../components/Loader';
import { Link } from 'react-router-dom';
import { ShoppingBag, ChevronRight } from 'lucide-react';
import { toast } from 'react-toastify';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getMyOrders();
        setOrders(data);
      } catch (err) {
        console.error(err);
        toast.error('Failed to load orders');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <Loader fullPage />;

  return (
    <div className="py-16 bg-zeitlos-cream min-h-screen text-zeitlos-black">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <h1 className="font-sans font-black text-3xl md:text-5xl text-zeitlos-black tracking-luxury uppercase mb-12 border-b border-zeitlos-black/10 pb-8">
          Order Log History
        </h1>

        {orders.length === 0 ? (
          <div className="text-center py-20 border border-zeitlos-black/5 bg-white shadow-sm rounded-lg">
            <ShoppingBag size={48} className="mx-auto text-zeitlos-gold/40 mb-6" />
            <h3 className="font-sans font-bold text-lg tracking-luxury uppercase text-zeitlos-gold mb-2">
              No orders registered
            </h3>
            <p className="text-xs text-zeitlos-grey mb-8 font-light">
              You haven't placed any orders with ZEITLOS yet.
            </p>
            <Link
              to="/shop"
              className="inline-block px-10 py-4 bg-zeitlos-black text-white text-xs font-bold tracking-luxury uppercase hover:bg-zeitlos-gold hover:text-zeitlos-black transition-all rounded-md shadow-md"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white border border-zeitlos-black/5 p-6 md:p-8 space-y-6 shadow-sm rounded-lg"
              >
                {/* Header Summary */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-zeitlos-black/5 pb-6">
                  <div>
                    <span className="text-[9px] text-zeitlos-grey uppercase tracking-wider block mb-1 font-semibold">
                      Order Reference
                    </span>
                    <span className="font-sans text-sm text-zeitlos-gold tracking-luxury font-bold uppercase">
                      {order.orderNumber}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] text-zeitlos-grey uppercase tracking-wider block mb-1 font-semibold">
                      Date Registered
                    </span>
                    <span className="text-xs text-zeitlos-black font-semibold">
                      {formatDate(order.createdAt)}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] text-zeitlos-grey uppercase tracking-wider block mb-1 font-semibold">
                      Grand Total
                    </span>
                    <span className="text-xs text-zeitlos-black font-bold tracking-wider">
                      {formatPrice(order.totalAmount)}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] text-zeitlos-grey uppercase tracking-wider block mb-1 font-semibold">
                      Delivery Status
                    </span>
                    <span className={`inline-block px-3 py-1 rounded-md text-[9px] tracking-luxury uppercase font-bold border ${
                      order.status === 'DELIVERED'
                        ? 'bg-green-50 border-green-300 text-green-700'
                        : order.status === 'SHIPPED'
                        ? 'bg-blue-50 border-blue-300 text-blue-700'
                        : order.status === 'CANCELLED'
                        ? 'bg-red-50 border-red-300 text-red-700'
                        : 'bg-yellow-50 border-yellow-300 text-yellow-800'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>

                {/* Shipping address & payment */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-light border-b border-zeitlos-black/5 pb-6">
                  <div>
                    <span className="text-zeitlos-grey block uppercase text-[9px] tracking-wider mb-1 font-semibold">Shipping Destination</span>
                    <p className="leading-relaxed text-zeitlos-black/80 font-medium">{order.shippingAddress}</p>
                  </div>
                  <div>
                    <span className="text-zeitlos-grey block uppercase text-[9px] tracking-wider mb-1 font-semibold">Payment Information</span>
                    <p className="leading-relaxed text-zeitlos-black/80">
                      Method: <span className="font-semibold text-zeitlos-black uppercase">{order.paymentMethod}</span> <br />
                      Status: <span className="font-semibold text-zeitlos-gold uppercase">{order.paymentStatus}</span>
                    </p>
                  </div>
                </div>

                {/* Items List */}
                <div className="space-y-4">
                  <h4 className="text-[10px] tracking-luxury uppercase text-zeitlos-gold font-sans font-bold">Items Purchased</h4>
                  <div className="divide-y divide-zeitlos-black/5">
                    {order.items?.map((item) => (
                      <div key={item.id} className="flex justify-between items-center py-3">
                        <div className="flex items-center space-x-3">
                          <ChevronRight size={10} className="text-zeitlos-gold" />
                          <span className="text-xs text-zeitlos-black font-semibold">
                            {item.product?.name || 'Streetwear Collection Item'}
                          </span>
                          <span className="text-xs text-zeitlos-grey font-medium">
                            x{item.quantity}
                          </span>
                        </div>
                        <span className="text-xs text-zeitlos-black font-bold tracking-wider">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    ))}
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

export default Orders;
