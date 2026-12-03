import React, { useState, useEffect } from 'react';
import { Product, Category, Order, User } from '../types';
import { LayoutDashboard, Package, ShoppingCart, Users, Settings, Plus, Edit, Trash2, CheckCircle2, TrendingUp, Sparkles, DollarSign, ShieldAlert, X, Clock, Lock, KeyRound } from 'lucide-react';

interface AdminViewProps {
  categories: Category[];
  products: Product[];
  settings: Record<string, string>;
  onRefreshData: () => void;
  onBackToStore: () => void;
}

export const AdminView: React.FC<AdminViewProps> = ({
  categories,
  products,
  settings,
  onRefreshData,
  onBackToStore
}) => {
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('aurelia_admin_unlocked') === 'true';
  });
  const [adminPasswordInput, setAdminPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const [activeTab, setActiveTab] = useState<'dashboard' | 'products' | 'orders' | 'customers' | 'rates' | 'security'>('dashboard');
  const [stats, setStats] = useState<any>({});
  const [orders, setOrders] = useState<Order[]>([]);
  const [customers, setCustomers] = useState<User[]>([]);

  const [localProducts, setLocalProducts] = useState<Product[]>(products);
  useEffect(() => {
    setLocalProducts(products);
  }, [products]);

  // New Product Modal state
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form fields for product
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id || 1);
  const [metalType, setMetalType] = useState('Gold');
  const [purity, setPurity] = useState('22K');
  const [weightGrams, setWeightGrams] = useState<number>(15);
  const [diamondCarat, setDiamondCarat] = useState<number>(0);
  const [diamondDetails, setDiamondDetails] = useState('');
  const [makingCharges, setMakingCharges] = useState<number>(2500);
  const [stoneCharges, setStoneCharges] = useState<number>(0);
  const [stock, setStock] = useState<number>(10);
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800');
  const [isFeatured, setIsFeatured] = useState(false);
  const [isBestselling, setIsBestselling] = useState(false);

  // Settings form state
  const [gold24k, setGold24k] = useState(settings.gold_rate_24k || '7250');
  const [gold22k, setGold22k] = useState(settings.gold_rate_22k || '6650');
  const [gold18k, setGold18k] = useState(settings.gold_rate_18k || '5450');
  const [silverRate, setSilverRate] = useState(settings.silver_rate || '920');
  const [gstPct, setGstPct] = useState(settings.gst_pct || '3');
  const [adminPassword, setAdminPassword] = useState(settings.admin_password || 'admin123');

  useEffect(() => {
    if (settings.admin_password) setAdminPassword(settings.admin_password);
    if (settings.gold_rate_24k) setGold24k(settings.gold_rate_24k);
    if (settings.gold_rate_22k) setGold22k(settings.gold_rate_22k);
    if (settings.gold_rate_18k) setGold18k(settings.gold_rate_18k);
    if (settings.silver_rate) setSilverRate(settings.silver_rate);
    if (settings.gst_pct) setGstPct(settings.gst_pct);
  }, [settings]);

  useEffect(() => {
    if (isAdminAuthenticated) {
      fetchStats();
      fetchOrders();
      fetchCustomers();
    }
  }, [isAdminAuthenticated]);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    let correctPassword = settings.admin_password || 'admin123';
    try {
      const res = await fetch('/api/settings');
      if (res.ok) {
        const data = await res.json();
        if (data.admin_password) {
          correctPassword = data.admin_password;
        }
      }
    } catch (err) {
      // Use fallback setting
    }

    if (adminPasswordInput === correctPassword) {
      setIsAdminAuthenticated(true);
      localStorage.setItem('aurelia_admin_unlocked', 'true');
      setPasswordError('');
    } else {
      setPasswordError('Invalid Admin Password. Default is admin123');
    }
  };

  const fetchStats = () => {
    fetch('/api/admin/stats')
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => console.error(err));
  };

  const fetchOrders = () => {
    fetch('/api/admin/orders')
      .then(res => res.json())
      .then(data => setOrders(data))
      .catch(err => console.error(err));
  };

  const fetchCustomers = () => {
    fetch('/api/admin/customers')
      .then(res => res.json())
      .then(data => setCustomers(data))
      .catch(err => console.error(err));
  };

  const handleSaveRates = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        gold_rate_24k: gold24k,
        gold_rate_22k: gold22k,
        gold_rate_18k: gold18k,
        silver_rate: silverRate,
        gst_pct: gstPct
      })
    });
    if (res.ok) {
      alert('Bullion rates & tax settings updated successfully!');
      onRefreshData();
    }
  };

  const handleSavePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        admin_password: adminPassword
      })
    });
    if (res.ok) {
      alert('Secure admin password updated successfully!');
      onRefreshData();
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name,
      description,
      category_id: categoryId,
      metal_type: metalType,
      purity,
      weight_grams: weightGrams,
      diamond_carat: diamondCarat,
      diamond_details: diamondDetails,
      making_charges: makingCharges,
      stone_charges: stoneCharges,
      stock,
      images: [imageUrl],
      is_featured: isFeatured,
      is_bestselling: isBestselling
    };

    const url = editingProduct ? `/api/products/${editingProduct.id}` : '/api/products';
    const method = editingProduct ? 'PUT' : 'POST';

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      setIsProductModalOpen(false);
      setEditingProduct(null);
      onRefreshData();
      fetchStats();
      resetProductForm();
    } else {
      alert('Failed to save product');
    }
  };

  const handleDeleteProduct = async (id: number) => {
    try {
      const res = await fetch(`/api/products/${id}`, { 
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setLocalProducts(prev => prev.filter(p => p.id !== id));
        onRefreshData();
        fetchStats();
      } else {
        alert(data.error || 'Failed to delete product from database.');
      }
    } catch (err: any) {
      alert('Error connecting to server: ' + (err.message || 'Unknown error'));
    }
  };

  const handleUpdateOrderStatus = async (orderId: number, orderStatus: string) => {
    const res = await fetch(`/api/orders/${orderId}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderStatus })
    });
    if (res.ok) {
      fetchOrders();
    }
  };

  const resetProductForm = () => {
    setName('');
    setDescription('');
    setWeightGrams(15);
    setMakingCharges(2500);
    setStoneCharges(0);
    setStock(10);
    setImageUrl('https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800');
    setIsFeatured(false);
    setIsBestselling(false);
    setEditingProduct(null);
  };

  const openEditModal = (p: Product) => {
    setEditingProduct(p);
    setName(p.name);
    setDescription(p.description);
    setCategoryId(p.category_id);
    setMetalType(p.metal_type);
    setPurity(p.purity);
    setWeightGrams(p.weight_grams);
    setDiamondCarat(p.diamond_carat || 0);
    setDiamondDetails(p.diamond_details || '');
    setMakingCharges(p.making_charges);
    setStoneCharges(p.stone_charges);
    setStock(p.stock);
    setImageUrl(p.images[0] || '');
    setIsFeatured(p.is_featured);
    setIsBestselling(p.is_bestselling);
    setIsProductModalOpen(true);
  };

  if (!isAdminAuthenticated) {
    return (
      <div className="min-h-screen bg-neutral-950 text-neutral-100 flex items-center justify-center p-4">
        <div className="bg-neutral-900 border border-[#D4AF37]/50 w-full max-w-md rounded-3xl p-8 space-y-6 shadow-2xl">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 rounded-full gold-gradient flex items-center justify-center text-black font-serif font-bold text-2xl mx-auto shadow-lg">
              A
            </div>
            <h2 className="font-serif text-2xl font-bold text-[#F5E6CA]">Admin Access Control</h2>
            <p className="text-xs text-neutral-400">Enter your secure admin password to manage Aurelia Luxe</p>
          </div>

          {passwordError && (
            <div className="bg-rose-900/50 border border-rose-500 text-rose-200 p-3 rounded-xl text-xs font-medium text-center">
              {passwordError}
            </div>
          )}

          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">Admin Password</label>
              <input
                type="text"
                required
                value={adminPasswordInput}
                onChange={(e) => setAdminPasswordInput(e.target.value)}
                placeholder="Enter password (default: admin123)"
                className="w-full bg-black border border-neutral-700 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-[#D4AF37]"
                autoFocus
              />
              <p className="text-[11px] text-neutral-500 mt-1">Note: Password is fully visible while typing.</p>
            </div>

            <button
              type="submit"
              className="w-full gold-gradient text-black font-bold py-3.5 rounded-xl shadow-lg hover:opacity-95 transition text-sm uppercase tracking-wider"
            >
              Unlock Control Board
            </button>
          </form>

          <div className="text-center pt-2">
            <button
              onClick={onBackToStore}
              className="text-xs text-neutral-400 hover:text-white underline transition"
            >
              Return to Customer Storefront
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-900 text-neutral-100 flex flex-col">
      
      {/* Top Header */}
      <header className="bg-black border-b border-[#D4AF37]/30 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center font-serif font-bold text-black text-xl">
            A
          </div>
          <div>
            <h1 className="font-serif text-xl font-bold tracking-widest text-[#F5E6CA]">AURELIA LUXE ADMIN</h1>
            <p className="text-[10px] uppercase tracking-widest text-[#D4AF37]">Secure Control Panel</p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => {
              setIsAdminAuthenticated(false);
              localStorage.removeItem('aurelia_admin_unlocked');
            }}
            className="bg-neutral-800 hover:bg-neutral-700 text-neutral-300 px-4 py-2 rounded-xl text-xs font-semibold transition"
          >
            Lock Admin
          </button>
          <button
            onClick={onBackToStore}
            className="bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 border border-[#D4AF37]/60 text-[#F5E6CA] px-4 py-2 rounded-xl text-xs font-semibold transition"
          >
            Exit to Customer Website
          </button>
        </div>
      </header>

      {/* Main Admin Body */}
      <div className="flex-1 flex flex-col lg:flex-row">
        
        {/* Sidebar Nav */}
        <aside className="w-full lg:w-64 bg-black/80 border-r border-neutral-800 p-6 space-y-2">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition flex items-center space-x-3 ${activeTab === 'dashboard' ? 'bg-[#D4AF37] text-black font-bold shadow-lg' : 'text-neutral-400 hover:text-white hover:bg-neutral-800'}`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Dashboard Analytics</span>
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition flex items-center space-x-3 ${activeTab === 'products' ? 'bg-[#D4AF37] text-black font-bold shadow-lg' : 'text-neutral-400 hover:text-white hover:bg-neutral-800'}`}
          >
            <Package className="w-4 h-4" />
            <span>Product Catalogue</span>
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition flex items-center space-x-3 ${activeTab === 'orders' ? 'bg-[#D4AF37] text-black font-bold shadow-lg' : 'text-neutral-400 hover:text-white hover:bg-neutral-800'}`}
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Order Management</span>
          </button>
          <button
            onClick={() => setActiveTab('customers')}
            className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition flex items-center space-x-3 ${activeTab === 'customers' ? 'bg-[#D4AF37] text-black font-bold shadow-lg' : 'text-neutral-400 hover:text-white hover:bg-neutral-800'}`}
          >
            <Users className="w-4 h-4" />
            <span>Customers</span>
          </button>
          <button
            onClick={() => setActiveTab('rates')}
            className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition flex items-center space-x-3 ${activeTab === 'rates' ? 'bg-[#D4AF37] text-black font-bold shadow-lg' : 'text-neutral-400 hover:text-white hover:bg-neutral-800'}`}
          >
            <Settings className="w-4 h-4" />
            <span>Bullion Rates & Taxes</span>
          </button>
          <button
            onClick={() => setActiveTab('security')}
            className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition flex items-center space-x-3 ${activeTab === 'security' ? 'bg-[#D4AF37] text-black font-bold shadow-lg' : 'text-neutral-400 hover:text-white hover:bg-neutral-800'}`}
          >
            <KeyRound className="w-4 h-4" />
            <span>Security & Password</span>
          </button>
        </aside>

        {/* Content Area */}
        <main className="flex-1 p-8 space-y-8 overflow-y-auto">
          
          {/* Dashboard Tab */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              <h2 className="font-serif text-2xl font-bold text-[#F5E6CA]">Executive Dashboard Analytics</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-black/60 border border-neutral-800 p-6 rounded-3xl space-y-2 shadow-xl">
                  <div className="flex justify-between items-center text-neutral-400">
                    <span className="text-xs uppercase tracking-wider">Total Sales Revenue</span>
                    <DollarSign className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <p className="font-serif text-3xl font-bold text-[#FFD700]">₹{(stats.totalSales || 0).toLocaleString()}</p>
                  <p className="text-xs text-emerald-500 font-medium">+18.4% from last month</p>
                </div>

                <div className="bg-black/60 border border-neutral-800 p-6 rounded-3xl space-y-2 shadow-xl">
                  <div className="flex justify-between items-center text-neutral-400">
                    <span className="text-xs uppercase tracking-wider">Total Orders</span>
                    <ShoppingCart className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <p className="font-serif text-3xl font-bold text-white">{stats.totalOrders || 0}</p>
                  <p className="text-xs text-neutral-400">All time confirmed orders</p>
                </div>

                <div className="bg-black/60 border border-neutral-800 p-6 rounded-3xl space-y-2 shadow-xl">
                  <div className="flex justify-between items-center text-neutral-400">
                    <span className="text-xs uppercase tracking-wider">Registered Customers</span>
                    <Users className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <p className="font-serif text-3xl font-bold text-white">{stats.totalCustomers || 0}</p>
                  <p className="text-xs text-neutral-400">Active patrons</p>
                </div>

                <div className="bg-black/60 border border-neutral-800 p-6 rounded-3xl space-y-2 shadow-xl">
                  <div className="flex justify-between items-center text-neutral-400">
                    <span className="text-xs uppercase tracking-wider">Active Products</span>
                    <Package className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                  <p className="font-serif text-3xl font-bold text-white">{stats.totalProducts || 0}</p>
                  <p className="text-xs text-neutral-400">Masterpieces in catalogue</p>
                </div>

                <div className="bg-black/60 border border-neutral-800 p-6 rounded-3xl space-y-2 shadow-xl">
                  <div className="flex justify-between items-center text-neutral-400">
                    <span className="text-xs uppercase tracking-wider">Pending Orders</span>
                    <Clock className="w-5 h-5 text-amber-500" />
                  </div>
                  <p className="font-serif text-3xl font-bold text-amber-400">{stats.pendingOrders || 0}</p>
                  <p className="text-xs text-neutral-400">Requiring dispatch</p>
                </div>

                <div className="bg-black/60 border border-neutral-800 p-6 rounded-3xl space-y-2 shadow-xl">
                  <div className="flex justify-between items-center text-neutral-400">
                    <span className="text-xs uppercase tracking-wider">Low Stock Warning</span>
                    <ShieldAlert className="w-5 h-5 text-rose-500" />
                  </div>
                  <p className="font-serif text-3xl font-bold text-rose-400">{stats.lowStockProducts || 0}</p>
                  <p className="text-xs text-neutral-400">Stock count &le; 3 units</p>
                </div>
              </div>
            </div>
          )}

          {/* Products Tab */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#F5E6CA]">Product Catalogue Management</h2>
                  <p className="text-xs text-neutral-400 mt-1">Add, edit, or remove jewellery masterworks instantly from customer website.</p>
                </div>
                <button
                  onClick={() => { resetProductForm(); setIsProductModalOpen(true); }}
                  className="gold-gradient text-black font-bold px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider transition shadow flex items-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Masterpiece</span>
                </button>
              </div>

              {/* Products Table */}
              <div className="bg-black/60 border border-neutral-800 rounded-3xl overflow-hidden shadow-xl">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-neutral-800 bg-neutral-900 text-neutral-400 text-xs uppercase tracking-wider">
                      <th className="p-4">Masterpiece</th>
                      <th className="p-4">Metal / Purity</th>
                      <th className="p-4">Weight</th>
                      <th className="p-4">Final Price</th>
                      <th className="p-4">Stock</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-800 text-sm">
                    {localProducts.map((product) => (
                      <tr key={product.id} className="hover:bg-neutral-800/55 transition">
                        <td className="p-4 flex items-center space-x-3">
                          <img src={product.images[0]} alt="" className="w-12 h-12 object-cover rounded-xl border border-neutral-700" />
                          <div>
                            <p className="font-serif font-bold text-white">{product.name}</p>
                            <p className="text-xs text-neutral-400">{product.metal_type}</p>
                          </div>
                        </td>
                        <td className="p-4 font-medium text-neutral-300">{product.metal_type} {product.purity}</td>
                        <td className="p-4 text-neutral-300">{product.weight_grams}g</td>
                        <td className="p-4 font-serif font-bold text-[#FFD700]">₹{product.pricing.finalPrice.toLocaleString()}</td>
                        <td className="p-4">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${product.stock > 3 ? 'bg-emerald-900/50 text-emerald-400' : 'bg-rose-900/50 text-rose-400'}`}>
                            {product.stock} units
                          </span>
                        </td>
                        <td className="p-4 text-right space-x-2">
                          <button
                            onClick={() => openEditModal(product)}
                            className="p-2 bg-neutral-800 hover:bg-neutral-700 text-[#D4AF37] rounded-xl transition"
                            title="Edit Product"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteProduct(product.id);
                            }}
                            className="p-2.5 bg-rose-900/40 hover:bg-rose-900 text-rose-300 rounded-xl transition cursor-pointer"
                            title="Delete Product"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#F5E6CA]">Customer Order Management</h2>
                <p className="text-xs text-neutral-400 mt-1">Review orders and update fulfillment statuses in real-time.</p>
              </div>

              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order.id} className="bg-black/60 border border-neutral-800 rounded-3xl p-6 space-y-4 shadow-xl">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-neutral-800 pb-4 gap-4">
                      <div>
                        <div className="flex items-center space-x-3">
                          <span className="font-serif font-bold text-lg text-white">{order.order_number}</span>
                          <span className="bg-[#D4AF37]/20 text-[#FFD700] text-xs font-bold px-3 py-1 rounded-full border border-[#D4AF37]/30">
                            {order.order_status}
                          </span>
                        </div>
                        <p className="text-xs text-neutral-400 mt-1">Customer: <b className="text-white">{order.customer_name}</b> ({order.customer_email}) • Tracking: <span className="text-[#D4AF37]">{order.tracking_number}</span></p>
                      </div>

                      <div className="flex items-center space-x-3">
                        <select
                          value={order.order_status}
                          onChange={(e) => handleUpdateOrderStatus(order.id, e.target.value)}
                          className="bg-neutral-900 border border-neutral-700 text-white rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:border-[#D4AF37]"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                        <span className="font-serif font-bold text-lg text-[#FFD700]">₹{order.total.toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center space-x-3 bg-neutral-900/60 p-3 rounded-2xl border border-neutral-800">
                          <img src={item.image} alt="" className="w-12 h-12 object-cover rounded-xl" />
                          <div>
                            <p className="font-serif font-bold text-xs text-white truncate">{item.name}</p>
                            <p className="text-[11px] text-neutral-400">Qty: {item.quantity} | Size: {item.size}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Customers Tab */}
          {activeTab === 'customers' && (
            <div className="space-y-6">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#F5E6CA]">Registered Customers</h2>
                <p className="text-xs text-neutral-400 mt-1">View active customer accounts and contact information.</p>
              </div>

              <div className="bg-black/60 border border-neutral-800 rounded-3xl overflow-hidden shadow-xl">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-neutral-800 bg-neutral-900 text-neutral-400 text-xs uppercase tracking-wider">
                      <th className="p-4">Customer Name</th>
                      <th className="p-4">Email</th>
                      <th className="p-4">Phone</th>
                      <th className="p-4">Role</th>
                      <th className="p-4">Registered Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-800 text-sm">
                    {customers.map((c) => (
                      <tr key={c.id} className="hover:bg-neutral-800/50 transition">
                        <td className="p-4 font-serif font-bold text-white">{c.name}</td>
                        <td className="p-4 text-neutral-300">{c.email}</td>
                        <td className="p-4 text-neutral-300">{c.phone || 'N/A'}</td>
                        <td className="p-4"><span className="bg-neutral-800 text-[#D4AF37] px-2.5 py-1 rounded-md text-xs">{c.role}</span></td>
                        <td className="p-4 text-neutral-400 text-xs">Recently registered</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Rates Tab */}
          {activeTab === 'rates' && (
            <div className="space-y-8 max-w-2xl">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#F5E6CA]">Bullion Rates & Tax Configuration</h2>
                <p className="text-xs text-neutral-400 mt-1">Update daily gold and silver bullion rates and applicable GST.</p>
              </div>

              <form onSubmit={handleSaveRates} className="bg-black/60 border border-neutral-800 rounded-3xl p-8 space-y-6 shadow-xl">
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">24K Gold Rate (₹/g)</label>
                      <input
                        type="number"
                        value={gold24k}
                        onChange={(e) => setGold24k(e.target.value)}
                        className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-sm text-white font-bold focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">22K Gold Rate (₹/g)</label>
                      <input
                        type="number"
                        value={gold22k}
                        onChange={(e) => setGold22k(e.target.value)}
                        className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-sm text-white font-bold focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">18K Gold Rate (₹/g)</label>
                      <input
                        type="number"
                        value={gold18k}
                        onChange={(e) => setGold18k(e.target.value)}
                        className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-sm text-white font-bold focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">Silver Rate (₹/g)</label>
                      <input
                        type="number"
                        value={silverRate}
                        onChange={(e) => setSilverRate(e.target.value)}
                        className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-sm text-white font-bold focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">GST Tax Percentage (%)</label>
                    <input
                      type="number"
                      value={gstPct}
                      onChange={(e) => setGstPct(e.target.value)}
                      className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-sm text-white font-bold focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full gold-gradient text-black font-bold py-4 rounded-xl text-sm uppercase tracking-wider shadow-lg hover:opacity-95 transition"
                >
                  Save Bullion Rates & Taxes
                </button>
              </form>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="space-y-8 max-w-2xl">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#F5E6CA]">Security & Admin Password</h2>
                <p className="text-xs text-neutral-400 mt-1">Change your secure admin control board password.</p>
              </div>

              <form onSubmit={handleSavePassword} className="bg-black/60 border border-neutral-800 rounded-3xl p-8 space-y-6 shadow-xl">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">New Admin Password</label>
                  <input
                    type="text"
                    required
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-sm text-white font-mono font-bold focus:outline-none focus:border-[#D4AF37]"
                  />
                  <p className="text-[11px] text-neutral-500 mt-1">Password is fully visible while typing.</p>
                </div>

                <button
                  type="submit"
                  className="w-full gold-gradient text-black font-bold py-4 rounded-xl text-sm uppercase tracking-wider shadow-lg hover:opacity-95 transition"
                >
                  Update Admin Password
                </button>
              </form>
            </div>
          )}

        </main>
      </div>

      {/* Add / Edit Product Modal */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-neutral-900 border border-[#D4AF37]/50 w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="bg-black p-6 flex justify-between items-center border-b border-neutral-800">
              <h3 className="font-serif text-xl font-bold text-[#F5E6CA]">
                {editingProduct ? 'Edit Masterpiece' : 'Add New Jewellery Masterpiece'}
              </h3>
              <button onClick={() => setIsProductModalOpen(false)} className="text-neutral-400 hover:text-white p-2">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="p-8 space-y-5 overflow-y-auto flex-1">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">Product Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Royal Diamond Chandelier Earrings"
                  className="w-full bg-black border border-neutral-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">Category</label>
                  <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(Number(e.target.value))}
                    className="w-full bg-black border border-neutral-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>{cat.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">Metal Type</label>
                  <select
                    value={metalType}
                    onChange={(e) => setMetalType(e.target.value)}
                    className="w-full bg-black border border-neutral-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  >
                    <option value="Gold">Gold</option>
                    <option value="Diamond">Diamond</option>
                    <option value="Silver">Silver</option>
                    <option value="Platinum">Platinum</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">Purity</label>
                  <input
                    type="text"
                    value={purity}
                    onChange={(e) => setPurity(e.target.value)}
                    placeholder="22K"
                    className="w-full bg-black border border-neutral-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">Weight (g)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={weightGrams}
                    onChange={(e) => setWeightGrams(Number(e.target.value))}
                    className="w-full bg-black border border-neutral-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">Stock</label>
                  <input
                    type="number"
                    value={stock}
                    onChange={(e) => setStock(Number(e.target.value))}
                    className="w-full bg-black border border-neutral-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">Making Charges (₹)</label>
                  <input
                    type="number"
                    value={makingCharges}
                    onChange={(e) => setMakingCharges(Number(e.target.value))}
                    className="w-full bg-black border border-neutral-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">Stone Charges (₹)</label>
                  <input
                    type="number"
                    value={stoneCharges}
                    onChange={(e) => setStoneCharges(Number(e.target.value))}
                    className="w-full bg-black border border-neutral-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">Product Image (Upload File or URL)</label>
                <div className="space-y-3">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onload = (uploadEvent) => {
                          if (uploadEvent.target?.result) {
                            setImageUrl(uploadEvent.target.result as string);
                          }
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-2 text-xs text-white file:mr-4 file:py-1.5 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#D4AF37] file:text-black hover:file:bg-[#E6CA65] cursor-pointer"
                  />
                  <input
                    type="text"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="Or paste image URL here"
                    className="w-full bg-black border border-neutral-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                  />
                  {imageUrl && (
                    <div className="w-20 h-20 rounded-xl overflow-hidden border border-neutral-700 bg-neutral-800">
                      <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-1">Description</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-black border border-neutral-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                ></textarea>
              </div>

              <div className="flex space-x-6 pt-2">
                <label className="flex items-center space-x-2 text-sm text-neutral-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="w-4 h-4 accent-[#D4AF37]"
                  />
                  <span>Feature on Homepage</span>
                </label>
                <label className="flex items-center space-x-2 text-sm text-neutral-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isBestselling}
                    onChange={(e) => setIsBestselling(e.target.checked)}
                    className="w-4 h-4 accent-[#D4AF37]"
                  />
                  <span>Mark as Bestseller</span>
                </label>
              </div>

              <div className="pt-4 border-t border-neutral-800 flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="px-6 py-2.5 bg-neutral-800 text-neutral-300 rounded-xl text-sm font-medium hover:bg-neutral-700 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 gold-gradient text-black font-bold rounded-xl text-sm transition shadow"
                >
                  {editingProduct ? 'Update Masterpiece' : 'Save & Publish Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
