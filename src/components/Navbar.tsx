import React, { useState } from 'react';
import { ShoppingBag, Heart, User, Search, Menu, X, Shield, Calculator, PhoneCall } from 'lucide-react';
import { Category, User as UserType } from '../types';

interface NavbarProps {
  currentView: string;
  setCurrentView: (view: string, param?: any) => void;
  categories: Category[];
  cartCount: number;
  wishlistCount: number;
  user: UserType | null;
  onOpenCart: () => void;
  onOpenCalculator: () => void;
  onOpenAuth: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  setCurrentView,
  categories,
  cartCount,
  wishlistCount,
  user,
  onOpenCart,
  onOpenCalculator,
  onOpenAuth,
  searchQuery,
  setSearchQuery
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [categoriesDropdownOpen, setCategoriesDropdownOpen] = useState(false);
  const [logoClicks, setLogoClicks] = useState(0);

  const handleLogoClick = () => {
    const next = logoClicks + 1;
    if (next >= 5) {
      setLogoClicks(0);
      setCurrentView('admin');
    } else {
      setLogoClicks(next);
      setCurrentView('home');
      setTimeout(() => setLogoClicks(0), 3000);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0B0B0B] text-[#FAF9F5] shadow-xl border-b border-[#D4AF37]/30">
      
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-[#8C6D23] via-[#D4AF37] to-[#8C6D23] text-black text-xs font-semibold py-1.5 px-4 text-center tracking-wider flex items-center justify-center space-x-4">
        <span className="flex items-center space-x-1">
          <Shield className="w-3.5 h-3.5 inline" />
          <span>Complimentary Insured Shipping Across India & Worldwide</span>
        </span>
        <span className="hidden md:inline">•</span>
        <span className="hidden md:inline">100% Certified BIS Hallmarked 22K Gold & VVS Diamonds</span>
        <span className="hidden lg:inline">•</span>
        <button 
          onClick={onOpenCalculator}
          className="hidden lg:inline-flex items-center space-x-1 underline hover:text-white transition font-bold"
        >
          <Calculator className="w-3.5 h-3.5 inline" />
          <span>Live Gold Rate Calculator</span>
        </button>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-[#FAF9F5] hover:text-[#D4AF37] p-2"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Logo */}
          <div className="flex-shrink-0 flex items-center space-x-3 cursor-pointer select-none" onClick={handleLogoClick} title="Aurelia Luxe">
            <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center shadow-lg border border-[#FFE87C]">
              <span className="font-serif font-bold text-black text-xl">A</span>
            </div>
            <div>
              <span className="font-serif text-2xl font-bold tracking-widest text-[#F5E6CA] block">AURELIA LUXE</span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] block -mt-1">Fine Jewellery House</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <button 
              onClick={() => setCurrentView('home')}
              className={`text-sm font-medium tracking-wide transition hover:text-[#D4AF37] ${currentView === 'home' ? 'text-[#D4AF37] font-semibold underline underline-offset-8' : 'text-neutral-300'}`}
            >
              Home
            </button>
            <button 
              onClick={() => setCurrentView('shop')}
              className={`text-sm font-medium tracking-wide transition hover:text-[#D4AF37] ${currentView === 'shop' ? 'text-[#D4AF37] font-semibold underline underline-offset-8' : 'text-neutral-300'}`}
            >
              All Collections
            </button>



            {/* Categories Dropdown */}
            <div className="relative group">
              <button 
                onMouseEnter={() => setCategoriesDropdownOpen(true)}
                onClick={() => setCategoriesDropdownOpen(!categoriesDropdownOpen)}
                className="text-sm font-medium tracking-wide text-neutral-300 hover:text-[#D4AF37] flex items-center space-x-1 py-2"
              >
                <span>Categories</span>
                <span className="text-xs">▼</span>
              </button>

              {categoriesDropdownOpen && (
                <div 
                  onMouseLeave={() => setCategoriesDropdownOpen(false)}
                  className="absolute top-full left-0 w-64 bg-[#0B0B0B] border border-[#D4AF37]/40 shadow-2xl rounded-xl py-3 z-50 grid grid-cols-1 gap-1"
                >
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setCurrentView('category', cat.slug);
                        setCategoriesDropdownOpen(false);
                      }}
                      className="text-left px-4 py-2 text-sm text-neutral-300 hover:bg-[#D4AF37]/20 hover:text-[#FFE87C] transition flex items-center justify-between"
                    >
                      <span>{cat.name}</span>
                      <span className="text-xs text-[#D4AF37]">→</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button 
              onClick={onOpenCalculator}
              className="text-sm font-medium tracking-wide text-[#D4AF37] hover:text-[#FFE87C] flex items-center space-x-1 bg-[#D4AF37]/10 px-3 py-1.5 rounded-lg border border-[#D4AF37]/30 transition"
            >
              <Calculator className="w-4 h-4" />
              <span>Gold Rate Calculator</span>
            </button>
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center space-x-5">
            
            {/* Search Input Toggle */}
            <div className="relative hidden md:flex items-center">
              {searchOpen ? (
                <div className="flex items-center bg-neutral-900 border border-[#D4AF37]/50 rounded-full px-3 py-1.5 animate-in fade-in duration-150">
                  <Search className="w-4 h-4 text-[#D4AF37] mr-2" />
                  <input
                    type="text"
                    placeholder="Search gold, diamonds..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') setCurrentView('shop');
                    }}
                    className="bg-transparent text-sm text-white placeholder-neutral-400 focus:outline-none w-48"
                    autoFocus
                  />
                  <button onClick={() => setSearchOpen(false)} className="text-neutral-400 hover:text-white ml-2 text-xs">✕</button>
                </div>
              ) : (
                <button 
                  onClick={() => setSearchOpen(true)}
                  className="text-neutral-300 hover:text-[#D4AF37] p-2 transition"
                  title="Search"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Wishlist */}
            <button 
              onClick={() => setCurrentView('wishlist')}
              className="text-neutral-300 hover:text-[#D4AF37] relative p-2 transition"
              title="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 bg-[#D4AF37] text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart */}
            <button 
              onClick={onOpenCart}
              className="text-neutral-300 hover:text-[#D4AF37] relative p-2 transition"
              title="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 gold-gradient text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Account / Login / Admin Button */}
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => {
                  if (user) {
                    if (user.role === 'admin') setCurrentView('admin');
                    else setCurrentView('account');
                  } else {
                    onOpenAuth();
                  }
                }}
                className="flex items-center space-x-2 bg-neutral-900 border border-[#D4AF37]/40 hover:border-[#D4AF37] px-3.5 py-2 rounded-xl text-xs font-medium text-[#FAF9F5] transition shadow"
              >
                <User className="w-4 h-4 text-[#D4AF37]" />
                <span className="hidden sm:inline">{user ? user.name.split(' ')[0] : 'Sign In'}</span>
              </button>

              {user?.role === 'admin' && (
                <button
                  onClick={() => setCurrentView('admin')}
                  className="bg-[#D4AF37] hover:bg-[#FFE87C] text-black px-3 py-2 rounded-xl text-xs font-bold transition shadow"
                  title="Admin Dashboard"
                >
                  Admin
                </button>
              )}
            </div>

          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0B0B0B] border-t border-neutral-800 px-6 py-6 space-y-4 animate-in slide-in-from-top duration-200">
          <div className="flex items-center bg-neutral-900 border border-neutral-700 rounded-xl px-3 py-2">
            <Search className="w-4 h-4 text-[#D4AF37] mr-2" />
            <input
              type="text"
              placeholder="Search jewellery..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  setCurrentView('shop');
                  setMobileMenuOpen(false);
                }
              }}
              className="bg-transparent text-sm text-white placeholder-neutral-400 focus:outline-none w-full"
            />
          </div>

          <div className="grid grid-cols-1 gap-2 pt-2">
            <button 
              onClick={() => { setCurrentView('home'); setMobileMenuOpen(false); }}
              className="text-left py-2 px-3 rounded-lg text-neutral-200 hover:bg-neutral-800 font-medium"
            >
              Home
            </button>
            <button 
              onClick={() => { setCurrentView('shop'); setMobileMenuOpen(false); }}
              className="text-left py-2 px-3 rounded-lg text-neutral-200 hover:bg-neutral-800 font-medium"
            >
              All Collections
            </button>

            <button 
              onClick={() => { onOpenCalculator(); setMobileMenuOpen(false); }}
              className="text-left py-2 px-3 rounded-lg text-[#D4AF37] hover:bg-neutral-800 font-medium flex items-center space-x-2"
            >
              <Calculator className="w-4 h-4" />
              <span>Live Gold Calculator</span>
            </button>
            <div className="border-t border-neutral-800 pt-3">
              <p className="text-xs text-neutral-400 uppercase tracking-widest px-3 mb-2">Categories</p>
              <div className="grid grid-cols-2 gap-1">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setCurrentView('category', cat.slug);
                      setMobileMenuOpen(false);
                    }}
                    className="text-left py-1.5 px-3 rounded-lg text-sm text-neutral-300 hover:bg-neutral-800 truncate"
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

    </header>
  );
};
