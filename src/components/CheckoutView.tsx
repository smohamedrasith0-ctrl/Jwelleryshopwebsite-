import React, { useState } from 'react';
import { CartItem, User, Order } from '../types';
import { ShieldCheck, CheckCircle2, Lock, ArrowLeft, Download, Printer } from 'lucide-react';

interface CheckoutViewProps {
  cartItems: CartItem[];
  discountAmount: number;
  couponCode: string;
  user: User | null;
  onBack: () => void;
  onOrderComplete: (order: Order) => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  cartItems,
  discountAmount,
  couponCode,
  user,
  onBack,
  onOrderComplete
}) => {
  const [fullName, setFullName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [email, setEmail] = useState(user?.email || '');
  const [addressLine1, setAddressLine1] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [pincode, setPincode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('UPI / QR Code');
  const [loading, setLoading] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.pricing.finalPrice * item.quantity), 0);
  const tax = Math.round(subtotal * 0.03); // included in finalPrice already or breakdown
  const finalTotal = Math.max(0, subtotal - discountAmount);

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const shippingAddress = {
      fullName,
      phone,
      addressLine1,
      city,
      state,
      pincode
    };

    const items = cartItems.map(item => ({
      id: item.product.id,
      name: item.product.name,
      price: item.product.pricing.finalPrice,
      quantity: item.quantity,
      size: item.size,
      image: item.product.images[0] || '',
      metal_type: item.product.metal_type,
      purity: item.product.purity
    }));

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id || null,
          customerName: fullName,
          customerEmail: email,
          customerPhone: phone,
          shippingAddress,
          items,
          subtotal,
          tax,
          shipping: 0,
          discount: discountAmount,
          total: finalTotal,
          paymentMethod
        })
      });

      const data = await res.json();
      if (res.ok) {
        const newOrder: Order = {
          id: data.orderId,
          order_number: data.orderNumber,
          user_id: user?.id,
          customer_name: fullName,
          customer_email: email,
          customer_phone: phone,
          shipping_address: shippingAddress,
          items,
          subtotal,
          tax,
          shipping: 0,
          discount: discountAmount,
          total: finalTotal,
          payment_method: paymentMethod,
          payment_status: 'Paid',
          order_status: 'Confirmed',
          tracking_number: data.trackingNumber,
          created_at: new Date().toISOString()
        };
        setCompletedOrder(newOrder);
        onOrderComplete(newOrder);
      } else {
        alert(data.error || 'Failed to place order');
      }
    } catch (err) {
      alert('Error placing order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (completedOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 space-y-8 animate-in fade-in duration-300">
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-neutral-200 shadow-xl text-center space-y-6">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600 shadow-inner">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#996515]">Order Successfully Placed</span>
            <h1 className="font-serif text-3xl font-extrabold text-neutral-900">Thank You For Your Patronage</h1>
            <p className="text-sm text-neutral-600">
              Your order <span className="font-bold text-neutral-900">{completedOrder.order_number}</span> has been confirmed and is being prepared with absolute precision.
            </p>
          </div>

          <div className="bg-neutral-50 p-6 rounded-2xl border border-neutral-200 text-left space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-neutral-500">Tracking Number:</span>
              <span className="font-bold text-[#996515]">{completedOrder.tracking_number}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-neutral-500">Estimated Delivery:</span>
              <span className="font-semibold text-neutral-900">3-5 Business Days (Insured Courier)</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-neutral-500">Payment Status:</span>
              <span className="font-semibold text-emerald-600">Paid Successfully ({completedOrder.payment_method})</span>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <button
              onClick={() => window.print()}
              className="bg-[#0B0B0B] hover:bg-neutral-800 text-[#FAF9F5] font-bold px-6 py-3 rounded-xl text-sm transition flex items-center space-x-2"
            >
              <Printer className="w-4 h-4 text-[#D4AF37]" />
              <span>Print Tax Invoice</span>
            </button>
            <button
              onClick={() => window.location.reload()}
              className="gold-gradient text-black font-bold px-6 py-3 rounded-xl text-sm transition shadow"
            >
              Return to Store
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <button 
        onClick={onBack}
        className="flex items-center space-x-2 text-neutral-600 hover:text-black transition text-sm font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Cart</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Checkout Form */}
        <div className="lg:col-span-7 space-y-8">
          <div className="bg-white p-8 rounded-3xl border border-neutral-200 shadow-sm space-y-6">
            <div className="flex items-center space-x-3 border-b border-neutral-100 pb-4">
              <div className="p-2 rounded-xl bg-[#0B0B0B] text-[#D4AF37]">
                <Lock className="w-5 h-5" />
              </div>
              <h2 className="font-serif text-xl font-bold text-neutral-900">Secure Express Checkout</h2>
            </div>

            <form onSubmit={handlePlaceOrder} id="checkout-form" className="space-y-6">
              
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-600">1. Customer Information</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Priya Sharma"
                      className="w-full bg-neutral-50 border border-neutral-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full bg-neutral-50 border border-neutral-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="priya@example.com"
                    className="w-full bg-neutral-50 border border-neutral-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-neutral-100">
                <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-600">2. Insured Shipping Address</h3>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1">Address Line 1</label>
                  <input
                    type="text"
                    required
                    value={addressLine1}
                    onChange={(e) => setAddressLine1(e.target.value)}
                    placeholder="House/Flat No., Street, Landmark"
                    className="w-full bg-neutral-50 border border-neutral-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">City</label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Mumbai"
                      className="w-full bg-neutral-50 border border-neutral-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">State</label>
                    <input
                      type="text"
                      required
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      placeholder="Maharashtra"
                      className="w-full bg-neutral-50 border border-neutral-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 mb-1">Pincode</label>
                    <input
                      type="text"
                      required
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      placeholder="400001"
                      className="w-full bg-neutral-50 border border-neutral-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-neutral-100">
                <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-600">3. Payment Method</h3>
                <div className="grid grid-cols-2 gap-4">
                  {['UPI / QR Code', 'Credit / Debit Card', 'Net Banking', 'Cash on Delivery'].map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`p-4 rounded-2xl border text-left font-medium text-sm transition ${paymentMethod === method ? 'bg-[#0B0B0B] text-[#FAF9F5] border-[#0B0B0B]' : 'bg-neutral-50 text-neutral-800 border-neutral-200 hover:border-[#D4AF37]'}`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

            </form>
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#0B0B0B] text-[#FAF9F5] p-8 rounded-3xl border border-[#D4AF37]/30 space-y-6 sticky top-28 shadow-2xl">
            <h3 className="font-serif text-xl font-bold text-[#F5E6CA] border-b border-neutral-800 pb-4">Order Summary ({cartItems.length} items)</h3>
            
            <div className="space-y-4 max-h-64 overflow-y-auto pr-2">
              {cartItems.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-sm">
                  <div className="flex items-center space-x-3">
                    <img src={item.product.images[0]} alt="" className="w-12 h-12 object-cover rounded-xl" />
                    <div>
                      <p className="font-medium text-white truncate max-w-[160px]">{item.product.name}</p>
                      <p className="text-xs text-neutral-400">Qty: {item.quantity} | Size: {item.size}</p>
                    </div>
                  </div>
                  <span className="font-serif font-bold text-[#FFD700]">₹{(item.product.pricing.finalPrice * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-neutral-800 pt-4 space-y-2 text-sm">
              <div className="flex justify-between text-neutral-400">
                <span>Subtotal</span>
                <span className="font-semibold text-white">₹{subtotal.toLocaleString()}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Coupon ({couponCode})</span>
                  <span className="font-semibold">-₹{discountAmount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-neutral-400">
                <span>Insured Shipping</span>
                <span className="font-semibold text-emerald-400">FREE</span>
              </div>
              <div className="border-t border-neutral-800 pt-3 flex justify-between items-center">
                <span className="font-serif text-lg font-bold text-[#F5E6CA]">Total Amount</span>
                <span className="font-serif text-2xl font-bold text-[#FFD700]">₹{finalTotal.toLocaleString()}</span>
              </div>
            </div>

            <button
              type="submit"
              form="checkout-form"
              disabled={loading}
              className="w-full gold-gradient text-black font-bold py-4 rounded-xl shadow-xl hover:opacity-95 transition text-sm uppercase tracking-wider disabled:opacity-50"
            >
              {loading ? 'Processing Secure Payment...' : `Pay ₹{finalTotal.toLocaleString()} & Place Order`}
            </button>

            <div className="flex items-center justify-center space-x-2 text-xs text-neutral-400 pt-2">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
              <span>Secured by 256-Bit SSL Encryption</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
