import React, { useState, useEffect } from 'react';
import { User, Order, Product } from '../types';
import { User as UserIcon, Package, Heart, LogOut, Shield, Truck, CheckCircle2, Clock } from 'lucide-react';

interface AccountViewProps {
  user: User;
  onLogout: () => void;
  wishlistProducts: Product[];
  onSelectProduct: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const AccountView: React.FC<AccountViewProps> = ({
  user,
  onLogout,
  wishlistProducts,
  onSelectProduct,
  onToggleWishlist,
  onAddToCart
}) => {
  const [activeTab, setActiveTab] = useState<'orders' | 'wishlist' | 'profile'>('orders');
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  useEffect(() => {
    fetch(`/api/orders?userId=${user.id}&email=${user.email}`)
      .then(res => res.json())
      .then(data => {
        setOrders(data);
        setLoadingOrders(false);
      })
      .catch(() => setLoadingOrders(false));
  }, [user]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header Banner */}
      <div className="bg-[#0B0B0B] text-[#FAF9F5] p-8 sm:p-10 rounded-3xl border border-[#D4AF37]/30 flex flex-col sm:flex-row justify-between items-center gap-6">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-full gold-gradient flex items-center justify-center text-black font-serif font-bold text-2xl shadow-xl">
            {user.name.charAt(0)}
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D4AF37]">Welcome Patron</span>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#F5E6CA]">{user.name}</h1>
            <p className="text-xs text-neutral-400 mt-1">{user.email} {user.phone ? `• ${user.phone}` : ''}</p>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="bg-neutral-900 border border-neutral-700 hover:border-[#D4AF37] text-neutral-200 px-5 py-2.5 rounded-xl text-xs font-medium transition flex items-center space-x-2"
        >
          <LogOut className="w-4 h-4 text-[#D4AF37]" />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-neutral-200 bg-white rounded-2xl p-1 shadow-sm">
        <button
          onClick={() => setActiveTab('orders')}
          className={`flex-1 py-3 text-center text-sm font-bold tracking-wider uppercase rounded-xl transition flex items-center justify-center space-x-2 ${activeTab === 'orders' ? 'bg-[#0B0B0B] text-[#FAF9F5]' : 'text-neutral-600 hover:text-black'}`}
        >
          <Package className="w-4 h-4 text-[#D4AF37]" />
          <span>My Orders ({orders.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('wishlist')}
          className={`flex-1 py-3 text-center text-sm font-bold tracking-wider uppercase rounded-xl transition flex items-center justify-center space-x-2 ${activeTab === 'wishlist' ? 'bg-[#0B0B0B] text-[#FAF9F5]' : 'text-neutral-600 hover:text-black'}`}
        >
          <Heart className="w-4 h-4 text-[#D4AF37]" />
          <span>Wishlist ({wishlistProducts.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('profile')}
          className={`flex-1 py-3 text-center text-sm font-bold tracking-wider uppercase rounded-xl transition flex items-center justify-center space-x-2 ${activeTab === 'profile' ? 'bg-[#0B0B0B] text-[#FAF9F5]' : 'text-neutral-600 hover:text-black'}`}
        >
          <UserIcon className="w-4 h-4 text-[#D4AF37]" />
          <span>Profile & Settings</span>
        </button>
      </div>

      {/* Content */}
      <div className="space-y-6">
        {activeTab === 'orders' && (
          <div className="space-y-6">
            {loadingOrders ? (
              <p className="text-center py-12 text-neutral-500">Loading your orders...</p>
            ) : orders.length === 0 ? (
              <div className="bg-white p-12 rounded-3xl border border-neutral-200 text-center space-y-4">
                <Package className="w-12 h-12 text-neutral-300 mx-auto" />
                <h3 className="font-serif text-xl font-bold text-neutral-900">No Orders Placed Yet</h3>
                <p className="text-sm text-neutral-500">When you purchase fine jewellery, your order history and live shipment tracking will appear here.</p>
              </div>
            ) : (
              orders.map((order) => (
                <div key={order.id} className="bg-white rounded-3xl border border-neutral-200 shadow-sm overflow-hidden p-6 sm:p-8 space-y-6">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-neutral-100 pb-4 gap-4">
                    <div>
                      <div className="flex items-center space-x-3">
                        <span className="font-serif font-bold text-lg text-neutral-900">{order.order_number}</span>
                        <span className="bg-[#D4AF37]/20 text-[#996515] text-xs font-bold px-3 py-1 rounded-full border border-[#D4AF37]/30">
                          {order.order_status}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-500 mt-1">Placed on {new Date(order.created_at).toLocaleDateString()} • Tracking: <span className="font-semibold text-neutral-800">{order.tracking_number}</span></p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-neutral-400 block">Total Amount</span>
                      <span className="font-serif font-bold text-xl text-[#996515]">₹{order.total.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex items-center space-x-3 bg-neutral-50 p-3 rounded-2xl border border-neutral-200">
                        <img src={item.image} alt="" className="w-14 h-14 object-cover rounded-xl" />
                        <div className="min-w-0">
                          <p className="font-serif font-bold text-sm text-neutral-900 truncate">{item.name}</p>
                          <p className="text-xs text-neutral-500">Qty: {item.quantity} | Size: {item.size}</p>
                          <p className="text-xs font-semibold text-[#996515]">₹{item.price.toLocaleString()}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Status Timeline */}
                  <div className="bg-neutral-50 p-4 rounded-2xl border border-neutral-200 flex items-center justify-between text-xs font-medium text-neutral-600">
                    <span className="flex items-center space-x-1.5 text-emerald-700"><CheckCircle2 className="w-4 h-4" /><span>Confirmed</span></span>
                    <span className="text-neutral-300">───</span>
                    <span className="flex items-center space-x-1.5 text-emerald-700"><CheckCircle2 className="w-4 h-4" /><span>Processing</span></span>
                    <span className="text-neutral-300">───</span>
                    <span className={`flex items-center space-x-1.5 ${['Shipped', 'Delivered'].includes(order.order_status) ? 'text-emerald-700' : 'text-neutral-400'}`}>
                      <Truck className="w-4 h-4" /><span>Shipped</span>
                    </span>
                    <span className="text-neutral-300">───</span>
                    <span className={`flex items-center space-x-1.5 ${order.order_status === 'Delivered' ? 'text-emerald-700' : 'text-neutral-400'}`}>
                      <CheckCircle2 className="w-4 h-4" /><span>Delivered</span>
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'wishlist' && (
          <div>
            {wishlistProducts.length === 0 ? (
              <div className="bg-white p-12 rounded-3xl border border-neutral-200 text-center space-y-4">
                <Heart className="w-12 h-12 text-neutral-300 mx-auto" />
                <h3 className="font-serif text-xl font-bold text-neutral-900">Your Wishlist is Empty</h3>
                <p className="text-sm text-neutral-500">Save your favorite fine jewellery pieces to your wishlist while browsing.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {wishlistProducts.map((product) => (
                  <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-md border border-neutral-200 flex flex-col group">
                    <div className="relative aspect-square overflow-hidden bg-neutral-100 cursor-pointer" onClick={() => onSelectProduct(product)}>
                      <img src={product.images[0]} alt="" className="w-full h-full object-cover group-hover:scale-105 transition duration-300" />
                      <button
                        onClick={() => onToggleWishlist(product)}
                        className="absolute top-3 right-3 p-2 rounded-full bg-[#D4AF37] text-black shadow"
                      >
                        <Heart className="w-4 h-4 fill-black" />
                      </button>
                    </div>
                    <div className="p-4 flex flex-col flex-grow justify-between space-y-3">
                      <div>
                        <h4 className="font-serif font-bold text-sm text-neutral-900 truncate">{product.name}</h4>
                        <p className="font-serif font-bold text-base text-[#996515] mt-1">₹{product.pricing.finalPrice.toLocaleString()}</p>
                      </div>
                      <button
                        onClick={() => onAddToCart(product)}
                        className="w-full bg-[#0B0B0B] hover:bg-neutral-800 text-[#FAF9F5] font-semibold py-2 rounded-xl text-xs transition"
                      >
                        Add to Bag
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="bg-white p-8 rounded-3xl border border-neutral-200 shadow-sm max-w-xl mx-auto space-y-6">
            <h3 className="font-serif text-xl font-bold text-neutral-900 border-b border-neutral-100 pb-4">Account Information</h3>
            <div className="space-y-4 text-sm">
              <div>
                <label className="block text-xs font-bold uppercase text-neutral-500">Full Name</label>
                <p className="font-medium text-neutral-900 mt-1">{user.name}</p>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-neutral-500">Email Address</label>
                <p className="font-medium text-neutral-900 mt-1">{user.email}</p>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-neutral-500">Phone Number</label>
                <p className="font-medium text-neutral-900 mt-1">{user.phone || 'Not provided'}</p>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-neutral-500">Account Privilege</label>
                <p className="font-medium text-[#996515] mt-1 uppercase tracking-wider">{user.role} Patron</p>
              </div>
            </div>
          </div>
        )}
      </div>

    </div>
  );
};
