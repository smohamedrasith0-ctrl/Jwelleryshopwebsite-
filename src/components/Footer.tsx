import React, { useState } from 'react';
import { ShieldCheck, Truck, RefreshCw, Award, Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="bg-[#0B0B0B] text-[#FAF9F5] border-t border-[#D4AF37]/30 pt-16 pb-12">
      
      {/* Brand Trust Badges */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 border-b border-neutral-800">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start space-y-3">
            <div className="p-3 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="font-serif font-bold text-[#F5E6CA] text-base">100% BIS Hallmarked</h4>
            <p className="text-xs text-neutral-400">Every gold and diamond masterpiece is certified for absolute purity and hallmarked.</p>
          </div>

          <div className="flex flex-col items-center md:items-start space-y-3">
            <div className="p-3 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37]">
              <Truck className="w-6 h-6" />
            </div>
            <h4 className="font-serif font-bold text-[#F5E6CA] text-base">Insured Express Shipping</h4>
            <p className="text-xs text-neutral-400">Fully insured secure door-to-door delivery with live tracking and tamper-proof packaging.</p>
          </div>

          <div className="flex flex-col items-center md:items-start space-y-3">
            <div className="p-3 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37]">
              <RefreshCw className="w-6 h-6" />
            </div>
            <h4 className="font-serif font-bold text-[#F5E6CA] text-base">Lifetime Exchange</h4>
            <p className="text-xs text-neutral-400">Enjoy lifetime buyback and 100% value exchange privileges across all fine collections.</p>
          </div>

          <div className="flex flex-col items-center md:items-start space-y-3">
            <div className="p-3 rounded-2xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37]">
              <Award className="w-6 h-6" />
            </div>
            <h4 className="font-serif font-bold text-[#F5E6CA] text-base">Master Artisans</h4>
            <p className="text-xs text-neutral-400">Handcrafted by generational master jewelers blending heritage heritage with modern precision.</p>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        
        {/* Brand Column */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center shadow-lg border border-[#FFE87C]">
              <span className="font-serif font-bold text-black text-xl">A</span>
            </div>
            <div>
              <span className="font-serif text-2xl font-bold tracking-widest text-[#F5E6CA] block">AURELIA LUXE</span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] block -mt-1">Fine Jewellery House</span>
            </div>
          </div>
          <p className="text-sm text-neutral-400 max-w-sm leading-relaxed">
            Crafting magnificent legacies in certified diamonds, 22K gold, and precious gemstones. Each creation tells a story of timeless elegance, passion, and uncompromised craftsmanship.
          </p>
          <div className="flex space-x-4 pt-2">
            <a href="#instagram" className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-700 flex items-center justify-center text-neutral-300 hover:text-[#D4AF37] hover:border-[#D4AF37] transition">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#facebook" className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-700 flex items-center justify-center text-neutral-300 hover:text-[#D4AF37] hover:border-[#D4AF37] transition">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#twitter" className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-700 flex items-center justify-center text-neutral-300 hover:text-[#D4AF37] hover:border-[#D4AF37] transition">
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h5 className="font-serif text-[#F5E6CA] font-semibold text-base mb-4 tracking-wider">Collections</h5>
          <ul className="space-y-2.5 text-sm text-neutral-400">
            <li><a href="#gold" className="hover:text-[#D4AF37] transition">22K Gold Jewellery</a></li>
            <li><a href="#diamonds" className="hover:text-[#D4AF37] transition">Certified Solitaires</a></li>
            <li><a href="#bridal" className="hover:text-[#D4AF37] transition">Royal Wedding Sets</a></li>
            <li><a href="#platinum" className="hover:text-[#D4AF37] transition">Platinum Bands</a></li>
            <li><a href="#silver" className="hover:text-[#D4AF37] transition">Silver Elegance</a></li>
          </ul>
        </div>

        {/* Customer Care */}
        <div>
          <h5 className="font-serif text-[#F5E6CA] font-semibold text-base mb-4 tracking-wider">Concierge</h5>
          <ul className="space-y-2.5 text-sm text-neutral-400">
            <li><a href="#faq" className="hover:text-[#D4AF37] transition">Track Your Order</a></li>
            <li><a href="#shipping" className="hover:text-[#D4AF37] transition">Insured Shipping Policy</a></li>
            <li><a href="#returns" className="hover:text-[#D4AF37] transition">Lifetime Exchange & Returns</a></li>
            <li><a href="#hallmark" className="hover:text-[#D4AF37] transition">BIS Hallmark Guide</a></li>
            <li><a href="#contact" className="hover:text-[#D4AF37] transition">Store Locator & Appointments</a></li>
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div className="space-y-4">
          <h5 className="font-serif text-[#F5E6CA] font-semibold text-base mb-4 tracking-wider">The Inner Circle</h5>
          <p className="text-xs text-neutral-400">Subscribe to receive private previews of royal collections, gold rate updates, and exclusive privileges.</p>
          {subscribed ? (
            <div className="bg-[#D4AF37]/20 border border-[#D4AF37] text-[#FAF9F5] p-3 rounded-xl text-xs font-medium text-center">
              Thank you for joining the Aurelia Inner Circle.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                placeholder="Enter your email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                required
                className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#D4AF37]"
              />
              <button
                type="submit"
                className="w-full gold-gradient text-black font-bold py-2.5 rounded-xl text-sm hover:opacity-95 transition shadow"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>

      </div>

      {/* Bottom Copyright */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500">
        <p>© 2026 Aurelia Luxe Fine Jewellery House. All Rights Reserved.</p>
        <div className="flex space-x-6 mt-4 sm:mt-0">
          <span className="hover:text-neutral-400 cursor-pointer">Privacy Policy</span>
          <span className="hover:text-neutral-400 cursor-pointer">Terms of Service</span>
          <span className="hover:text-neutral-400 cursor-pointer">Security Certification</span>
        </div>
      </div>

    </footer>
  );
};
