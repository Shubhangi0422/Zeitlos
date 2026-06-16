import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getProducts, getCategories, createProduct, deleteProduct, createCategory, deleteCategory } from '../services/productService';
import { getOrders, updateOrderStatus } from '../services/orderService';
import { formatPrice, formatDate } from '../utils/formatters';
import Loader from '../components/Loader';
import { toast } from 'react-toastify';
import { 
  Package, 
  FolderPlus, 
  ShoppingBag, 
  ChevronDown, 
  ChevronUp, 
  Trash2, 
  Plus, 
  Check, 
  Activity, 
  TrendingUp,
  Clock, 
  ExternalLink, 
  Coins,
  Upload
} from 'lucide-react';

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());
  
  // Tab states: products, categories, orders
  const [activeTab, setActiveTab] = useState('products');

  // Expanded order tracking
  const [expandedOrders, setExpandedOrders] = useState({});

  // Form states - Add Product
  const [prodName, setProdName] = useState('');
  const [prodDesc, setProdDesc] = useState('');
  const [prodPrice, setProdPrice] = useState('');
  const [prodStock, setProdStock] = useState('10');
  const [prodCategory, setProdCategory] = useState('');
  const [prodImage, setProdImage] = useState('');
  const [imageMode, setImageMode] = useState('url'); // 'url' or 'upload'

  // Form states - Add Category
  const [catName, setCatName] = useState('');
  const [catDesc, setCatDesc] = useState('');

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      toast.error('File size exceeds 2MB limit');
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setProdImage(reader.result); // Save Base64 representation
      toast.success('Garment image loaded successfully');
    };
    reader.readAsDataURL(file);
  };

  const loadData = async () => {
    try {
      const prodsData = await getProducts({ limit: 100 });
      const catsData = await getCategories();
      const ordsData = await getOrders();
      
      setProducts(prodsData.products || []);
      setCategories(catsData || []);
      setOrders(ordsData || []);

      const realCats = catsData.filter(c => !c.isDummy);
      if (realCats.length > 0) {
        setProdCategory(realCats[0].id);
      } else {
        setProdCategory('');
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleProductCreate = async (e) => {
    e.preventDefault();
    if (!prodName || !prodDesc || !prodPrice || !prodCategory) {
      toast.warning('Please enter all required fields');
      return;
    }

    try {
      const imagesArray = prodImage ? [prodImage] : [];
      await createProduct({
        name: prodName,
        description: prodDesc,
        price: parseFloat(prodPrice),
        stock: parseInt(prodStock),
        categoryId: prodCategory,
        images: imagesArray,
      });

      toast.success('Product created successfully');
      setProdName('');
      setProdDesc('');
      setProdPrice('');
      setProdStock('10');
      setProdImage('');
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not create product');
    }
  };

  const handleProductDelete = async (productId) => {
    const productToDelete = products.find(p => p.id === productId);
    if (productToDelete?.isDummy) {
      toast.warning('Demo products cannot be deleted. Register a custom garment first.');
      return;
    }
    if (!window.confirm('Are you sure you want to delete this creation?')) return;
    try {
      await deleteProduct(productId);
      toast.success('Product removed successfully');
      loadData();
    } catch (err) {
      toast.error('Failed to delete product');
    }
  };

  const handleCategoryCreate = async (e) => {
    e.preventDefault();
    if (!catName) return;

    try {
      await createCategory({
        name: catName,
        description: catDesc,
      });
      toast.success('Category created successfully');
      setCatName('');
      setCatDesc('');
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not create category');
    }
  };

  const handleCategoryDelete = async (catId) => {
    const categoryToDelete = categories.find(c => c.id === catId);
    if (categoryToDelete?.isDummy) {
      toast.warning('Demo collections cannot be deleted. Create a custom collection first.');
      return;
    }
    if (!window.confirm('Are you sure you want to delete this category? All child products will also be removed.')) return;
    try {
      await deleteCategory(catId);
      toast.success('Category removed successfully');
      loadData();
    } catch (err) {
      toast.error('Failed to delete category');
    }
  };

  const handleOrderStatusUpdate = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, { status: newStatus });
      toast.success(`Order status updated to ${newStatus}`);
      loadData();
    } catch (err) {
      toast.error('Failed to update order status');
    }
  };

  const handleOrderPaymentUpdate = async (orderId, newPayStatus) => {
    try {
      await updateOrderStatus(orderId, { paymentStatus: newPayStatus });
      toast.success(`Order payment updated to ${newPayStatus}`);
      loadData();
    } catch (err) {
      toast.error('Failed to update payment status');
    }
  };

  const toggleOrderExpand = (orderId) => {
    setExpandedOrders(prev => ({
      ...prev,
      [orderId]: !prev[orderId]
    }));
  };

  // Helper calculations for metrics
  const totalSalesVal = orders
    .filter(o => o.paymentStatus === 'PAID' || o.status === 'DELIVERED')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const totalWarehouseVal = products.reduce((sum, p) => sum + (p.price * p.stock), 0);

  if (loading) return <Loader fullPage />;

  return (
    <div className="py-24 bg-[#F8F7F4] text-[#111111] min-h-screen relative overflow-hidden font-sans">
      
      {/* Subtle ambient mesh background glows */}
      <div className="absolute top-[-20%] right-[-10%] w-[55vw] h-[55vw] bg-[#D4AF37]/3 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-15%] w-[45vw] h-[45vw] bg-[#D4AF37]/2 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 pt-8">
        
        {/* ─── Luxury Operational Header ─── */}
        <div className="border-b border-[#111111]/10 pb-8 mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-600"></span>
              </span>
              <span className="text-[8px] tracking-[0.4em] uppercase text-green-600 font-black">
                Atelier Concierge Live &bull; System Online
              </span>
            </div>
            <h1 className="font-sans font-black text-3xl md:text-5xl text-[#111111] tracking-[0.18em] uppercase leading-none">
              Zeitlos
            </h1>
            <p className="text-[#111111]/50 text-[10px] tracking-widest uppercase font-semibold">
              Premium Administrative Operations Hub
            </p>
          </div>

          {/* Dynamic clock widget */}
          <div className="flex items-center gap-3 p-3 bg-white border border-[#111111]/10 rounded-none shadow-sm backdrop-blur-md">
            <Clock size={14} className="text-[#D4AF37]" />
            <div className="text-right">
              <p className="text-[10px] font-bold tracking-widest text-[#111111] leading-none">
                {currentTime.toLocaleTimeString()}
              </p>
              <p className="text-[7px] font-black text-[#111111]/30 uppercase mt-1 tracking-wider">
                {currentTime.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
              </p>
            </div>
          </div>
        </div>

        {/* ─── Premium Metrics Showcase Grid ─── */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          
          <div className="bg-white border border-[#111111]/5 p-6 backdrop-blur-md flex items-center justify-between shadow-xs relative group hover:border-[#D4AF37]/50 transition-colors duration-300">
            <div className="space-y-1.5">
              <span className="text-[8px] uppercase tracking-[0.2em] text-[#111111]/45 block font-bold">Sales Volume (Paid)</span>
              <span className="text-xl font-bold text-[#D4AF37] block leading-none">{formatPrice(totalSalesVal)}</span>
              <span className="text-[7px] text-green-600 tracking-wider font-semibold uppercase block">Verified Settlements</span>
            </div>
            <Coins size={28} className="text-[#111111]/10 group-hover:text-[#D4AF37]/45 transition-colors duration-300" />
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/25 to-transparent" />
          </div>

          <div className="bg-white border border-[#111111]/5 p-6 backdrop-blur-md flex items-center justify-between shadow-xs relative group hover:border-[#D4AF37]/50 transition-colors duration-300">
            <div className="space-y-1.5">
              <span className="text-[8px] uppercase tracking-[0.2em] text-[#111111]/45 block font-bold">Catalog Stock Value</span>
              <span className="text-xl font-bold text-[#111111] block leading-none">{formatPrice(totalWarehouseVal)}</span>
              <span className="text-[7px] text-[#111111]/30 tracking-wider font-semibold uppercase block">{products.reduce((a, b) => a + b.stock, 0)} Pcs In Stock</span>
            </div>
            <Package size={28} className="text-[#111111]/10 group-hover:text-[#D4AF37]/45 transition-colors duration-300" />
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/25 to-transparent" />
          </div>

          <div className="bg-white border border-[#111111]/5 p-6 backdrop-blur-md flex items-center justify-between shadow-xs relative group hover:border-[#D4AF37]/50 transition-colors duration-300">
            <div className="space-y-1.5">
              <span className="text-[8px] uppercase tracking-[0.2em] text-[#111111]/45 block font-bold">Categories Defined</span>
              <span className="text-xl font-bold text-[#111111] block leading-none">{categories.length} Drops</span>
              <span className="text-[7px] text-[#111111]/30 tracking-wider font-semibold uppercase block">Active Collection Anchors</span>
            </div>
            <FolderPlus size={28} className="text-[#111111]/10 group-hover:text-[#D4AF37]/45 transition-colors duration-300" />
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/25 to-transparent" />
          </div>

          <div className="bg-white border border-[#111111]/5 p-6 backdrop-blur-md flex items-center justify-between shadow-xs relative group hover:border-[#D4AF37]/50 transition-colors duration-300">
            <div className="space-y-1.5">
              <span className="text-[8px] uppercase tracking-[0.2em] text-[#111111]/45 block font-bold">Pipeline Orders</span>
              <span className="text-xl font-bold text-[#D4AF37] block leading-none">{orders.length} Inbound</span>
              <span className="text-[7px] text-[#111111]/30 tracking-wider font-semibold uppercase block">Customer Invoices</span>
            </div>
            <ShoppingBag size={28} className="text-[#111111]/10 group-hover:text-[#D4AF37]/45 transition-colors duration-300" />
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/25 to-transparent" />
          </div>

        </div>

        {/* ─── Premium Tab Panel Selector ─── */}
        <div className="flex border-b border-[#111111]/10 mb-10 overflow-x-auto select-none">
          {['products', 'categories', 'orders'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-10 py-4 text-[9px] tracking-[0.3em] uppercase font-black border-b-2 transition-all duration-300 relative whitespace-nowrap ${
                activeTab === tab
                  ? 'border-[#111111] text-[#111111]'
                  : 'border-transparent text-[#111111]/40 hover:text-[#111111]'
              }`}
            >
              {tab === 'products' && 'Garment Catalog'}
              {tab === 'categories' && 'Collection Anchors'}
              {tab === 'orders' && 'Order Runway'}
            </button>
          ))}
        </div>

        {/* ─── Animated Tab Content Panes ─── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
          >
            
            {/* ─── TAB 1: GARMENT CATALOG ─── */}
            {activeTab === 'products' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                
                {/* Form: Register Creation */}
                <div className="lg:col-span-4 bg-white border border-[#111111]/10 p-6 shadow-sm">
                  <h3 className="font-sans font-bold text-xs tracking-widest uppercase text-[#D4AF37] mb-6 pb-2 border-b border-[#111111]/5">
                    Register New Creation
                  </h3>
                  <form onSubmit={handleProductCreate} className="space-y-4">
                    <div>
                      <label className="block text-[8px] tracking-widest uppercase text-[#111111]/50 mb-1.5 font-bold">Garment Title</label>
                      <input
                        type="text"
                        value={prodName}
                        onChange={(e) => setProdName(e.target.value)}
                        className="w-full bg-[#F8F7F4] border border-[#111111]/15 focus:border-[#D4AF37] text-[#111111] text-xs px-4 py-3 focus:outline-none transition-all rounded-none placeholder:text-[#111111]/20"
                        placeholder="e.g. Oversized Structured Tee"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[8px] tracking-widest uppercase text-[#111111]/50 mb-1.5 font-bold">Detailed specifications</label>
                      <textarea
                        rows="3"
                        value={prodDesc}
                        onChange={(e) => setProdDesc(e.target.value)}
                        className="w-full bg-[#F8F7F4] border border-[#111111]/15 focus:border-[#D4AF37] text-[#111111] text-xs p-3 focus:outline-none transition-all rounded-none placeholder:text-[#111111]/20"
                        placeholder="e.g. 240GSM heavyweight double combed cotton loopback panel details..."
                        required
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[8px] tracking-widest uppercase text-[#111111]/50 mb-1.5 font-bold">Atelier Price (₹)</label>
                        <input
                          type="number"
                          step="1"
                          value={prodPrice}
                          onChange={(e) => setProdPrice(e.target.value)}
                          className="w-full bg-[#F8F7F4] border border-[#111111]/15 focus:border-[#D4AF37] text-[#111111] text-xs px-4 py-3 focus:outline-none transition-all rounded-none placeholder:text-[#111111]/20"
                          placeholder="2499"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-[8px] tracking-widest uppercase text-[#111111]/50 mb-1.5 font-bold">Limited Stock Qty</label>
                        <input
                          type="number"
                          value={prodStock}
                          onChange={(e) => setProdStock(e.target.value)}
                          className="w-full bg-[#F8F7F4] border border-[#111111]/15 focus:border-[#D4AF37] text-[#111111] text-xs px-4 py-3 focus:outline-none transition-all rounded-none placeholder:text-[#111111]/20"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[8px] tracking-widest uppercase text-[#111111]/50 mb-1.5 font-bold">Select Drop Category</label>
                      <select
                        value={prodCategory}
                        onChange={(e) => setProdCategory(e.target.value)}
                        className="w-full bg-white border border-[#111111]/15 focus:border-[#D4AF37] text-[#111111] text-xs px-4 py-3.5 focus:outline-none transition-all rounded-none"
                      >
                        <option value="">-- Select Drop Category --</option>
                        {categories.filter(c => !c.isDummy).map((c) => (
                          <option key={c.id} value={c.id} className="bg-white text-[#111111]">{c.name}</option>
                        ))}
                      </select>
                    </div>

                    {categories.filter(c => !c.isDummy).length === 0 && (
                      <div className="p-3 bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[9px] text-[#111111] uppercase tracking-widest font-black rounded-none shadow-xs">
                        ⚠️ No collection anchors found in the database. Please create a category under the "Collection Anchors" tab first.
                      </div>
                    )}

                    <div>
                      <div className="flex justify-between items-center mb-1.5">
                        <label className="block text-[8px] tracking-widest uppercase text-[#111111]/50 font-bold">Garment Photo Source</label>
                        <div className="flex gap-2 text-[7px] font-black uppercase tracking-widest">
                          <button
                            type="button"
                            onClick={() => {
                              setImageMode('url');
                              setProdImage('');
                            }}
                            className={`px-2 py-0.5 border transition-all ${imageMode === 'url' ? 'bg-[#111111] text-white border-[#111111]' : 'border-[#111111]/10 text-[#111111]/60'}`}
                          >
                            URL
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setImageMode('upload');
                              setProdImage('');
                            }}
                            className={`px-2 py-0.5 border transition-all ${imageMode === 'upload' ? 'bg-[#111111] text-white border-[#111111]' : 'border-[#111111]/10 text-[#111111]/60'}`}
                          >
                            Upload File
                          </button>
                        </div>
                      </div>

                      {imageMode === 'url' ? (
                        <input
                          type="url"
                          value={prodImage}
                          onChange={(e) => setProdImage(e.target.value)}
                          placeholder="https://images.unsplash.com/..."
                          className="w-full bg-[#F8F7F4] border border-[#111111]/15 focus:border-[#D4AF37] text-[#111111] text-xs px-4 py-3 focus:outline-none transition-all rounded-none placeholder:text-[#111111]/20"
                        />
                      ) : (
                        <div className="relative border border-dashed border-[#111111]/20 hover:border-[#D4AF37]/50 p-6 text-center cursor-pointer transition-all bg-[#F8F7F4] group">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          />
                          <Upload size={18} className="mx-auto text-[#111111]/40 mb-2 group-hover:text-[#D4AF37]" />
                          <span className="block text-[9px] tracking-widest uppercase text-[#111111]/60 font-bold">
                            {prodImage.startsWith('data:') ? 'Image Loaded' : 'Click to Select File'}
                          </span>
                          <span className="block text-[7px] text-[#111111]/30 mt-1 uppercase font-semibold">
                            Supports PNG, JPG, WEBP (Max 2MB)
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Live Garment Image Preview container */}
                    {prodImage && (
                      <div className="pt-2">
                        <span className="block text-[8px] tracking-widest uppercase text-[#111111]/30 mb-1 font-bold">Garment Preview</span>
                        <div className="aspect-[4/3] w-full border border-[#111111]/10 overflow-hidden relative bg-[#F8F7F4]">
                          <img 
                            src={prodImage} 
                            alt="Live Creation Preview" 
                            className="w-full h-full object-cover filter brightness-95" 
                            onError={(e) => { e.target.style.display = 'none'; }}
                          />
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full py-4 bg-[#111111] text-white hover:bg-[#D4AF37] hover:text-black text-[9px] font-black tracking-widest uppercase transition-colors duration-300 rounded-none shadow-md mt-6"
                    >
                      Publish Creation
                    </button>
                  </form>
                </div>

                {/* List: Garments in Catalog */}
                <div className="lg:col-span-8 space-y-4">
                  <div className="overflow-x-auto shadow-sm border border-[#111111]/10 bg-white">
                    <table className="w-full text-left text-xs divide-y divide-[#111111]/5">
                      <thead>
                        <tr className="bg-[#F8F7F4] text-[#111111]/50 font-bold uppercase tracking-[0.2em] text-[8px] border-b border-[#111111]/10">
                          <th className="p-4">Visual Details</th>
                          <th className="p-4">Category</th>
                          <th className="p-4">Atelier Cost</th>
                          <th className="p-4">Stock Limit</th>
                          <th className="p-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#111111]/5">
                        {products.map((p) => {
                          const stockPercent = Math.min(100, Math.max(0, (p.stock / 150) * 100));
                          return (
                            <tr key={p.id} className="hover:bg-[#F8F7F4]/40 transition-all group">
                              <td className="p-4 flex items-center space-x-3">
                                <div className="h-10 w-8 border border-[#111111]/10 overflow-hidden flex-shrink-0 bg-white">
                                  <img 
                                    src={p.images[0] || "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=100"} 
                                    alt={p.name} 
                                    className="h-full w-full object-cover" 
                                  />
                                </div>
                                <div className="truncate max-w-[200px]">
                                  <p className="font-sans font-black text-[#111111] text-[11px] uppercase tracking-wider">
                                    {p.name}
                                    {p.isDummy && (
                                      <span className="ml-2 px-1.5 py-0.5 text-[7px] tracking-widest bg-[#111111]/5 text-[#111111]/45 border border-[#111111]/10 font-black rounded-none inline-block">
                                        DEMO CREATION
                                      </span>
                                    )}
                                  </p>
                                  <p className="text-[9px] text-[#111111]/40 truncate max-w-xs font-semibold uppercase tracking-wider">{p.description}</p>
                                </div>
                              </td>
                              <td className="p-4 uppercase text-[8px] tracking-widest text-[#D4AF37] font-black">{p.category?.name}</td>
                              <td className="p-4 text-[#111111] font-black text-[11px]">{formatPrice(p.price)}</td>
                              
                              {/* Stock bar column */}
                              <td className="p-4 font-bold text-[#111111]/60">
                                <div className="space-y-1">
                                  <span className="text-[9px] block leading-none">{p.stock} pcs</span>
                                  <div className="h-[2px] w-16 bg-[#111111]/10 relative">
                                    <div 
                                      className={`h-full absolute left-0 top-0 transition-all duration-700 ${p.stock <= 5 ? 'bg-red-500' : 'bg-[#D4AF37]'}`}
                                      style={{ width: `${stockPercent}%` }}
                                    />
                                  </div>
                                </div>
                              </td>

                              <td className="p-4 text-right">
                                <button
                                  onClick={() => handleProductDelete(p.id)}
                                  className="text-[#111111]/25 hover:text-red-500 p-2.5 transition-colors border border-transparent hover:border-red-500/20 hover:bg-red-500/5 group-hover:text-[#111111]/60"
                                >
                                  <Trash2 size={13} />
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* ─── TAB 2: COLLECTION ANCHORS ─── */}
            {activeTab === 'categories' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                
                {/* Form: Register Category */}
                <div className="lg:col-span-4 bg-white border border-[#111111]/10 p-6 shadow-sm">
                  <h3 className="font-sans font-bold text-xs tracking-widest uppercase text-[#D4AF37] mb-6 pb-2 border-b border-[#111111]/5">
                    Anchor New Collection
                  </h3>
                  <form onSubmit={handleCategoryCreate} className="space-y-4">
                    <div>
                      <label className="block text-[8px] tracking-widest uppercase text-[#111111]/40 mb-1.5 font-bold">Category Title</label>
                      <input
                        type="text"
                        value={catName}
                        onChange={(e) => setCatName(e.target.value)}
                        placeholder="e.g. Knitwear, Cargo Pants..."
                        className="w-full bg-[#F8F7F4] border border-[#111111]/15 focus:border-[#D4AF37] text-[#111111] text-xs px-4 py-3 focus:outline-none transition-all rounded-none placeholder:text-[#111111]/20"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[8px] tracking-widest uppercase text-[#111111]/40 mb-1.5 font-bold">Anchor Description</label>
                      <textarea
                        rows="3"
                        value={catDesc}
                        onChange={(e) => setCatDesc(e.target.value)}
                        className="w-full bg-[#F8F7F4] border border-[#111111]/15 focus:border-[#D4AF37] text-[#111111] text-xs p-3 focus:outline-none transition-all rounded-none placeholder:text-[#111111]/20"
                        placeholder="e.g. Streetwear patterns and designs dedicated to heavy weave knit components..."
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-4 bg-[#111111] text-white hover:bg-[#D4AF37] hover:text-black text-[9px] font-black tracking-widest uppercase transition-colors duration-300 rounded-none shadow-md mt-6"
                    >
                      Publish Collection
                    </button>
                  </form>
                </div>

                {/* List: Categories */}
                <div className="lg:col-span-8 space-y-4">
                  <div className="overflow-x-auto shadow-sm border border-[#111111]/10 bg-white">
                    <table className="w-full text-left text-xs divide-y divide-[#111111]/5">
                      <thead>
                        <tr className="bg-[#F8F7F4] text-[#111111]/50 font-bold uppercase tracking-[0.2em] text-[8px] border-b border-[#111111]/10">
                          <th className="p-4">Collection Title</th>
                          <th className="p-4">Slug Reference</th>
                          <th className="p-4">Description details</th>
                          <th className="p-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#111111]/5">
                        {categories.map((c) => (
                          <tr key={c.id} className="hover:bg-[#F8F7F4]/40 transition-colors group">
                            <td className="p-4 font-sans font-black text-[#111111] text-[11px] tracking-wide uppercase">
                               {c.name}
                               {c.isDummy && (
                                 <span className="ml-2 px-1.5 py-0.5 text-[7px] tracking-widest bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 font-black rounded-none inline-block">
                                   DEMO ANCHOR
                                 </span>
                               )}
                             </td>
                            <td className="p-4 text-[#D4AF37] font-black uppercase text-[9px] tracking-widest">{c.slug}</td>
                            <td className="p-4 text-[#111111]/40 font-medium truncate max-w-xs">{c.description || 'N/A'}</td>
                            <td className="p-4 text-right">
                              <button
                                onClick={() => handleCategoryDelete(c.id)}
                                className="text-[#111111]/25 hover:text-red-500 p-2.5 transition-colors border border-transparent hover:border-red-500/20 hover:bg-red-500/5 group-hover:text-[#111111]/60"
                              >
                                <Trash2 size={13} />
                              </button>
                            </td>
                            </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            )}

            {/* ─── TAB 3: ORDER RUNWAY (EXPANDABLE) ─── */}
            {activeTab === 'orders' && (
              <div className="space-y-6">
                <div className="overflow-x-auto shadow-sm border border-[#111111]/10 bg-white">
                  <table className="w-full text-left text-xs divide-y divide-[#111111]/5">
                    <thead>
                      <tr className="bg-[#F8F7F4] text-[#111111]/50 font-bold uppercase tracking-[0.2em] text-[8px] border-b border-[#111111]/10">
                        <th className="p-4">Order details</th>
                        <th className="p-4">Customer profile</th>
                        <th className="p-4">Settlement amount</th>
                        <th className="p-4">Invoice date</th>
                        <th className="p-4">Delivery pipeline</th>
                        <th className="p-4">Payment status</th>
                        <th className="p-4 text-right">Preview</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#111111]/5">
                      {orders.map((o) => (
                        <React.Fragment key={o.id}>
                          <tr className={`hover:bg-[#F8F7F4]/40 transition-colors ${expandedOrders[o.id] ? 'bg-[#F8F7F4]/20' : ''}`}>
                            <td className="p-4">
                              <span className="font-sans font-black text-[#111111] text-[11px] uppercase tracking-wider">{o.orderNumber}</span>
                              <div className="text-[9px] text-[#111111]/40 mt-0.5 max-w-xs truncate uppercase font-semibold">{o.shippingAddress}</div>
                            </td>
                            <td className="p-4">
                              <p className="text-[#111111] font-bold text-[11px]">{o.user?.firstName} {o.user?.lastName}</p>
                              <p className="text-[9px] text-[#111111]/45 font-semibold">{o.user?.email}</p>
                            </td>
                            <td className="p-4 text-[#D4AF37] font-black text-[11px]">{formatPrice(o.totalAmount)}</td>
                            <td className="p-4 font-bold text-[#111111]/40">{formatDate(o.createdAt)}</td>
                            
                            {/* Delivery Status Selector */}
                            <td className="p-4">
                              <select
                                value={o.status}
                                onChange={(e) => handleOrderStatusUpdate(o.id, e.target.value)}
                                className="bg-white border border-[#111111]/15 text-[#111111] text-[10px] p-2 focus:outline-none focus:border-[#D4AF37] rounded-none font-bold uppercase tracking-wider"
                              >
                                <option value="PENDING">PENDING</option>
                                <option value="PAID">PAID</option>
                                <option value="SHIPPED">SHIPPED</option>
                                <option value="DELIVERED">DELIVERED</option>
                                <option value="CANCELLED">CANCELLED</option>
                              </select>
                            </td>

                            {/* Payment Status Selector */}
                            <td className="p-4">
                              <select
                                value={o.paymentStatus}
                                onChange={(e) => handleOrderPaymentUpdate(o.id, e.target.value)}
                                className="bg-white border border-[#111111]/15 text-[#D4AF37] text-[10px] p-2 focus:outline-none focus:border-[#D4AF37] rounded-none font-bold uppercase tracking-wider"
                              >
                                <option value="PENDING">PENDING</option>
                                <option value="PAID">PAID</option>
                                <option value="FAILED">FAILED</option>
                                <option value="REFUNDED">REFUNDED</option>
                              </select>
                            </td>

                            <td className="p-4 text-right">
                              <button
                                onClick={() => toggleOrderExpand(o.id)}
                                className="p-2 border border-[#111111]/10 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all bg-transparent inline-flex items-center gap-1 uppercase text-[8px] font-black tracking-widest text-[#111111]/50"
                              >
                                <span>Items</span>
                                {expandedOrders[o.id] ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                              </button>
                            </td>
                          </tr>

                          {/* Expanded Order Items Row */}
                          {expandedOrders[o.id] && (
                            <tr className="bg-[#F8F7F4]/50 border-t-0">
                              <td colSpan="7" className="p-6 border-b border-[#111111]/10">
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  className="space-y-4"
                                >
                                  <h4 className="text-[9px] tracking-widest uppercase text-[#D4AF37] font-black border-b border-[#111111]/5 pb-2">
                                    Customer Item Details ({o.items?.length || 0} Positions)
                                  </h4>
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {o.items?.map((item) => (
                                      <div key={item.id} className="flex items-center justify-between p-3 bg-white border border-[#111111]/10 rounded-none shadow-xs">
                                        <div className="flex items-center space-x-3">
                                          <div className="h-12 w-9 border border-[#111111]/10 bg-[#F8F7F4] flex-shrink-0">
                                            {item.product?.images?.[0] && (
                                              <img 
                                                src={item.product.images[0]} 
                                                alt={item.product.name} 
                                                className="w-full h-full object-cover" 
                                              />
                                            )}
                                          </div>
                                          <div>
                                            <p className="text-[10px] font-black text-[#111111] uppercase tracking-wider">{item.product?.name || 'Unknown Creation'}</p>
                                            <p className="text-[8px] text-[#111111]/40 font-bold uppercase mt-0.5">Quantity: {item.quantity} units</p>
                                          </div>
                                        </div>
                                        <div className="text-right">
                                          <p className="text-[10px] font-black text-[#D4AF37]">{formatPrice(item.price)}</p>
                                          <p className="text-[8px] text-[#111111]/30 font-bold mt-0.5">Total: {formatPrice(item.price * item.quantity)}</p>
                                        </div>
                                      </div>
                                    ))}
                                    {(!o.items || o.items.length === 0) && (
                                      <p className="text-[10px] text-[#111111]/30 uppercase font-black">No invoice positions registered.</p>
                                    )}
                                  </div>
                                </motion.div>
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

          </motion.div>
        </AnimatePresence>

      </div>
    </div>
  );
};

export default AdminDashboard;
