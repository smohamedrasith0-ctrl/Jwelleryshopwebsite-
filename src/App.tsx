import React, { useState, useEffect } from 'react';
import { Product, Category, Banner, CartItem, User, Order } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { ShopView } from './components/ShopView';
import { ProductDetailView } from './components/ProductDetailView';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutView } from './components/CheckoutView';
import { AccountView } from './components/AccountView';
import { GoldCalculatorModal } from './components/GoldCalculatorModal';
import { AuthModal } from './components/AuthModal';
import { AdminView } from './components/AdminView';

export default function App() {
  const [currentView, setCurrentView] = useState<string>(() => {
    if (window.location.pathname.includes('/admin') || window.location.hash === '#admin') {
      return 'admin';
    }
    return 'home';
  });
  const [viewParam, setViewParam] = useState<any>(null);

  useEffect(() => {
    const handlePopState = () => {
      if (window.location.pathname.includes('/admin') || window.location.hash === '#admin') {
        setCurrentView('admin');
      } else if (currentView === 'admin') {
        setCurrentView('home');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [currentView]);

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [settings, setSettings] = useState<Record<string, string>>({});
  
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<number[]>([]);
  const [user, setUser] = useState<User | null>(null);

  // Modals
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // Checkout state
  const [discountAmount, setDiscountAmount] = useState(0);
  const [couponCode, setCouponCode] = useState('');

  // Selected product for detail view
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const loadAllData = () => {
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => setSettings(data))
      .catch(err => console.error(err));

    fetch('/api/categories')
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => console.error(err));

    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error(err));

    fetch('/api/banners')
      .then(res => res.json())
      .then(data => setBanners(data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    loadAllData();
  }, []);

  const handleNavigate = (view: string, param?: any) => {
    setCurrentView(view);
    setViewParam(param || null);
    if (view === 'admin') {
      window.history.pushState({}, '', '/admin');
    } else if (currentView === 'admin') {
      window.history.pushState({}, '', '/');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product: Product, size: string = 'Standard') => {
    setCartItems(prev => {
      const existingIndex = prev.findIndex(item => item.product.id === product.id && item.size === size);
      if (existingIndex > -1) {
        const copy = [...prev];
        copy[existingIndex].quantity += 1;
        return copy;
      }
      return [...prev, { product, quantity: 1, size, metalPurity: product.purity }];
    });
    setIsCartOpen(true);
  };

  const handleBuyNow = (product: Product, size: string = 'Standard') => {
    handleAddToCart(product, size);
  };

  const handleToggleWishlist = (product: Product) => {
    setWishlistIds(prev => {
      if (prev.includes(product.id)) {
        return prev.filter(id => id !== product.id);
      }
      return [...prev, product.id];
    });
  };

  const handleAddReview = async (productId: number, rating: number, comment: string, userName: string) => {
    await fetch(`/api/products/${productId}/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: user?.id, userName, rating, comment })
    });
    // Refresh product details
    fetch(`/api/products/${productId}`)
      .then(res => res.json())
      .then(updated => setSelectedProduct(updated));
  };

  if (currentView === 'admin') {
    return (
      <AdminView
        categories={categories}
        products={products}
        settings={settings}
        onRefreshData={loadAllData}
        onBackToStore={() => handleNavigate('home')}
      />
    );
  }

  const wishlistProducts = products.filter(p => wishlistIds.includes(p.id));
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-[#1A1A1A]">
      
      {/* Navbar */}
      <Navbar
        currentView={currentView}
        setCurrentView={handleNavigate}
        categories={categories}
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        user={user}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenCalculator={() => setIsCalculatorOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        searchQuery=""
        setSearchQuery={() => {}}
      />

      {/* Main Views */}
      <main className="flex-1">
        {currentView === 'home' && (
          <HomeView
            banners={banners}
            categories={categories}
            products={products}
            settings={settings}
            setCurrentView={handleNavigate}
            onSelectProduct={(p) => { setSelectedProduct(p); handleNavigate('product', p.id); }}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlistIds}
            onAddToCart={handleAddToCart}
            onOpenCalculator={() => setIsCalculatorOpen(true)}
          />
        )}

        {currentView === 'shop' && (
          <ShopView
            products={products}
            categories={categories}
            searchQuery=""
            setSearchQuery={() => {}}
            onSelectProduct={(p) => { setSelectedProduct(p); handleNavigate('product', p.id); }}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlistIds}
            onAddToCart={handleAddToCart}
          />
        )}

        {currentView === 'category' && (
          <ShopView
            products={products}
            categories={categories}
            selectedCategorySlug={viewParam}
            searchQuery=""
            setSearchQuery={() => {}}
            onSelectProduct={(p) => { setSelectedProduct(p); handleNavigate('product', p.id); }}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlistIds}
            onAddToCart={handleAddToCart}
          />
        )}

        {currentView === 'product' && selectedProduct && (
          <ProductDetailView
            product={selectedProduct}
            onBack={() => handleNavigate('shop')}
            onAddToCart={handleAddToCart}
            onBuyNow={(p, size) => { handleBuyNow(p, size); handleNavigate('checkout'); }}
            onToggleWishlist={handleToggleWishlist}
            isWishlisted={wishlistIds.includes(selectedProduct.id)}
            user={user}
            onAddReview={handleAddReview}
          />
        )}

        {currentView === 'cart' && (
          <ShopView
            products={products}
            categories={categories}
            searchQuery=""
            setSearchQuery={() => {}}
            onSelectProduct={(p) => { setSelectedProduct(p); handleNavigate('product', p.id); }}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlistIds}
            onAddToCart={handleAddToCart}
          />
        )}

        {currentView === 'checkout' && (
          <CheckoutView
            cartItems={cartItems}
            discountAmount={discountAmount}
            couponCode={couponCode}
            user={user}
            onBack={() => setIsCartOpen(true)}
            onOrderComplete={() => setCartItems([])}
          />
        )}

        {currentView === 'account' && user && (
          <AccountView
            user={user}
            onLogout={() => { setUser(null); handleNavigate('home'); }}
            wishlistProducts={wishlistProducts}
            onSelectProduct={(p) => { setSelectedProduct(p); handleNavigate('product', p.id); }}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
          />
        )}

        {currentView === 'wishlist' && (
          <div className="max-w-7xl mx-auto px-4 py-12 space-y-8">
            <h1 className="font-serif text-3xl font-bold text-neutral-900">Your Wishlist ({wishlistProducts.length})</h1>
            {wishlistProducts.length === 0 ? (
              <div className="bg-white p-12 rounded-3xl border border-neutral-200 text-center space-y-4">
                <p className="text-sm text-neutral-500">Your wishlist is currently empty.</p>
                <button onClick={() => handleNavigate('shop')} className="gold-gradient text-black font-bold px-6 py-3 rounded-xl text-sm shadow">
                  Explore Collections
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {wishlistProducts.map(product => (
                  <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-md border border-neutral-200 flex flex-col group">
                    <div className="relative aspect-square overflow-hidden bg-neutral-100 cursor-pointer" onClick={() => { setSelectedProduct(product); handleNavigate('product', product.id); }}>
                      <img src={product.images[0]} alt="" className="w-full h-full object-cover group-hover:scale-105 transition" />
                    </div>
                    <div className="p-4 flex flex-col flex-grow justify-between space-y-3">
                      <div>
                        <h4 className="font-serif font-bold text-sm text-neutral-900 truncate">{product.name}</h4>
                        <p className="font-serif font-bold text-base text-[#996515] mt-1">₹{product.pricing.finalPrice.toLocaleString()}</p>
                      </div>
                      <button
                        onClick={() => handleAddToCart(product)}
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
      </main>

      {/* Footer */}
      <Footer />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={(productId, size, qty) => {
          if (qty <= 0) {
            setCartItems(prev => prev.filter(item => !(item.product.id === productId && item.size === size)));
          } else {
            setCartItems(prev => prev.map(item => item.product.id === productId && item.size === size ? { ...item, quantity: qty } : item));
          }
        }}
        onRemoveItem={(productId, size) => {
          setCartItems(prev => prev.filter(item => !(item.product.id === productId && item.size === size)));
        }}
        onProceedToCheckout={(disc, code) => {
          setDiscountAmount(disc);
          setCouponCode(code);
          setIsCartOpen(false);
          handleNavigate('checkout');
        }}
      />

      {/* Gold Calculator Modal */}
      <GoldCalculatorModal
        isOpen={isCalculatorOpen}
        onClose={() => setIsCalculatorOpen(false)}
        settings={settings}
      />

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={(loggedInUser) => {
          setUser(loggedInUser);
          if (loggedInUser.role === 'admin') {
            handleNavigate('admin');
          } else {
            handleNavigate('account');
          }
        }}
      />

    </div>
  );
}
