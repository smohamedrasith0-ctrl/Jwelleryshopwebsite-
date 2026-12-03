import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, Trash2, ShoppingBag, ArrowRight, Tag, ShieldCheck } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: number, size: string, quantity: number) => void;
  onRemoveItem: (productId: number, size: string) => void;
  onProceedToCheckout: (discountAmount: number, couponCode: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout
}) => {
  const [couponCode, setCouponCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [couponError, setCouponError] = useState('');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.pricing.finalPrice * item.quantity), 0);
  const finalTotal = Math.max(0, subtotal - discountAmount);

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    try {
      const res = await fetch('/api/coupons/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: couponCode, orderAmount: subtotal })
      });
      const data = await res.json();
      if (res.ok) {
        setDiscountAmount(data.discountAmount);
        setAppliedCoupon(data.code);
        setCouponCode('');
      } else {
        setCouponError(data.error || 'Invalid coupon');
      }
    } catch (err) {
      setCouponError('Failed to verify coupon');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FAF9F5] shadow-2xl flex flex-col border-l border-[#D4AF37]/30">
          
          {/* Header */}
          <div className="bg-[#0B0B0B] text-[#FAF9F5] p-6 flex items-center justify-between border-b border-[#D4AF37]/30">
            <div className="flex items-center space-x-3">
              <ShoppingBag className="w-5 h-5 text-[#D4AF37]" />
              <h3 className="font-serif text-lg font-bold tracking-wide text-[#F5E6CA]">Your Shopping Bag ({cartItems.length})</h3>
            </div>
            <button onClick={onClose} className="text-neutral-400 hover:text-white p-2">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-20 space-y-4">
                <ShoppingBag className="w-16 h-16 text-neutral-300 mx-auto" />
                <p className="font-serif text-lg font-bold text-neutral-800">Your bag is empty</p>
                <p className="text-xs text-neutral-500">Explore our fine collections and add masterpieces to your bag.</p>
              </div>
            ) : (
              cartItems.map((item, idx) => (
                <div key={`${item.product.id}-${item.size}-${idx}`} className="bg-white p-4 rounded-2xl border border-neutral-200 shadow-sm flex space-x-4 items-center">
                  <img 
                    src={item.product.images[0] || ''} 
                    alt={item.product.name} 
                    className="w-20 h-20 object-cover rounded-xl border border-neutral-200 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-serif font-bold text-sm text-neutral-900 truncate">{item.product.name}</h4>
                    <p className="text-xs text-neutral-500 mt-0.5">Size/Length: <span className="font-medium text-neutral-800">{item.size}</span></p>
                    <p className="font-serif font-bold text-[#996515] mt-1">₹{item.product.pricing.finalPrice.toLocaleString()}</p>
                    
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-neutral-300 rounded-lg overflow-hidden">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.size, item.quantity - 1)}
                          className="px-2.5 py-1 bg-neutral-100 hover:bg-neutral-200 text-xs font-bold"
                        >
                          -
                        </button>
                        <span className="px-3 text-xs font-bold">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.size, item.quantity + 1)}
                          className="px-2.5 py-1 bg-neutral-100 hover:bg-neutral-200 text-xs font-bold"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.product.id, item.size)}
                        className="text-neutral-400 hover:text-rose-600 p-1.5"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout */}
          {cartItems.length > 0 && (
            <div className="bg-white border-t border-neutral-200 p-6 space-y-4">
              
              {/* Coupon Form */}
              <div className="space-y-2">
                {appliedCoupon ? (
                  <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-xl text-xs flex justify-between items-center">
                    <span>Coupon <b>{appliedCoupon}</b> applied (-₹{discountAmount.toLocaleString()})</span>
                    <button onClick={() => { setDiscountAmount(0); setAppliedCoupon(''); }} className="text-xs underline font-bold">Remove</button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex space-x-2">
                    <div className="relative flex-1">
                      <Tag className="absolute left-3 top-2.5 w-4 h-4 text-neutral-400" />
                      <input
                        type="text"
                        placeholder="Coupon Code (e.g. LUXE10)"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                        className="w-full bg-neutral-50 border border-neutral-300 rounded-xl pl-9 pr-3 py-2 text-xs font-medium uppercase focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="bg-neutral-900 hover:bg-black text-[#FAF9F5] px-4 py-2 rounded-xl text-xs font-bold transition"
                    >
                      Apply
                    </button>
                  </form>
                )}
                {couponError && <p className="text-xs text-rose-600">{couponError}</p>}
              </div>

              {/* Subtotal & Totals */}
              <div className="space-y-2 text-sm border-t border-neutral-100 pt-3">
                <div className="flex justify-between text-neutral-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-neutral-900">₹{subtotal.toLocaleString()}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Discount</span>
                    <span className="font-semibold">-₹{discountAmount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-neutral-600">
                  <span>Insured Shipping</span>
                  <span className="font-semibold text-emerald-600">FREE</span>
                </div>
                <div className="border-t border-neutral-200 pt-2 flex justify-between items-center">
                  <span className="font-serif font-bold text-base text-neutral-900">Total Amount</span>
                  <span className="font-serif font-extrabold text-xl text-[#996515]">₹{finalTotal.toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  onProceedToCheckout(discountAmount, appliedCoupon);
                  onClose();
                }}
                className="w-full gold-gradient text-black font-bold py-4 rounded-xl shadow-xl hover:opacity-95 transition flex items-center justify-center space-x-2 text-sm uppercase tracking-wider"
              >
                <span>Proceed to Secure Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center space-x-2 text-[11px] text-neutral-500 pt-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>256-Bit Encrypted Secure Checkout</span>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
