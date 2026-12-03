import React from 'react';
import { Product, Category, Banner } from '../types';
import { Sparkles, ArrowRight, ShieldCheck, Star, Award, Heart, ShoppingBag } from 'lucide-react';

interface HomeViewProps {
  banners: Banner[];
  categories: Category[];
  products: Product[];
  settings: Record<string, string>;
  setCurrentView: (view: string, param?: any) => void;
  onSelectProduct: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  wishlistIds: number[];
  onAddToCart: (product: Product) => void;
  onOpenCalculator: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  banners,
  categories,
  products,
  settings,
  setCurrentView,
  onSelectProduct,
  onToggleWishlist,
  wishlistIds,
  onAddToCart,
  onOpenCalculator
}) => {
  const featuredProducts = products.filter(p => p.is_featured);
  const bestsellingProducts = products.filter(p => p.is_bestselling);

  return (
    <div className="space-y-20 pb-20">
      
      {/* Hero Section */}
      <div className="relative bg-[#0B0B0B] text-[#FAF9F5] overflow-hidden min-h-[620px] flex items-center">
        <div className="absolute inset-0 opacity-40 mix-blend-luminosity">
          <img 
            src={banners[0]?.image_url || "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=1600"} 
            alt="Hero Jewellery" 
            className="w-full h-full object-cover scale-105 animate-pulse duration-1000"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B] via-[#0B0B0B]/80 to-transparent"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 bg-[#D4AF37]/20 border border-[#D4AF37]/40 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#FFD700] tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Royal Heritage 2026 Collection</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-6xl font-extrabold tracking-tight text-[#F5E6CA] leading-tight">
              {banners[0]?.title || "The Royal Heritage Collection"}
            </h1>
            <p className="text-neutral-300 text-base sm:text-lg max-w-lg leading-relaxed">
              {banners[0]?.subtitle || "Exquisite 22K Gold & Certified VVS Diamonds crafted for eternity by master artisans."}
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => setCurrentView('shop')}
                className="gold-gradient text-black font-bold px-8 py-4 rounded-xl shadow-xl hover:opacity-95 transition flex items-center space-x-3 text-sm tracking-wider uppercase"
              >
                <span>Explore Masterpieces</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={onOpenCalculator}
                className="bg-neutral-900 border border-[#D4AF37]/60 hover:border-[#D4AF37] text-[#FAF9F5] font-semibold px-8 py-4 rounded-xl transition text-sm tracking-wider uppercase"
              >
                Live Gold Calculator
              </button>
            </div>
          </div>

          {/* Live Gold Rate Widget Card */}
          <div className="bg-[#141414]/90 border border-[#D4AF37]/40 p-8 rounded-3xl shadow-2xl backdrop-blur-md space-y-6">
            <div className="flex justify-between items-center border-b border-neutral-800 pb-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping"></div>
                <h3 className="font-serif text-[#F5E6CA] font-bold text-lg">Live Bullion Rates</h3>
              </div>
              <span className="text-xs text-[#D4AF37] bg-[#D4AF37]/10 px-2.5 py-1 rounded-full border border-[#D4AF37]/30">Updated Daily</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-black/60 p-4 rounded-2xl border border-neutral-800">
                <p className="text-xs text-neutral-400 uppercase">24K Yellow Gold</p>
                <p className="text-2xl font-serif font-bold text-[#FFD700] mt-1">₹{Number(settings.gold_rate_24k || 7250).toLocaleString()}<span className="text-xs font-sans text-neutral-400">/g</span></p>
              </div>
              <div className="bg-black/60 p-4 rounded-2xl border border-neutral-800">
                <p className="text-xs text-neutral-400 uppercase">22K BIS Gold</p>
                <p className="text-2xl font-serif font-bold text-[#FFD700] mt-1">₹{Number(settings.gold_rate_22k || 6650).toLocaleString()}<span className="text-xs font-sans text-neutral-400">/g</span></p>
              </div>
              <div className="bg-black/60 p-4 rounded-2xl border border-neutral-800">
                <p className="text-xs text-neutral-400 uppercase">18K Gold</p>
                <p className="text-2xl font-serif font-bold text-[#FFD700] mt-1">₹{Number(settings.gold_rate_18k || 5450).toLocaleString()}<span className="text-xs font-sans text-neutral-400">/g</span></p>
              </div>
              <div className="bg-black/60 p-4 rounded-2xl border border-neutral-800">
                <p className="text-xs text-neutral-400 uppercase">Sterling Silver</p>
                <p className="text-2xl font-serif font-bold text-neutral-200 mt-1">₹{Number(settings.silver_rate || 920).toLocaleString()}<span className="text-xs font-sans text-neutral-400">/g</span></p>
              </div>
            </div>

            <button
              onClick={onOpenCalculator}
              className="w-full bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 border border-[#D4AF37]/50 text-[#F5E6CA] font-medium py-3 rounded-xl text-sm transition flex items-center justify-center space-x-2"
            >
              <span>Calculate Custom Jewellery Price</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Shop By Category */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#996515]">Curated Collections</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-neutral-900">Shop By Category</h2>
          <div className="w-16 h-0.5 bg-[#D4AF37] mx-auto"></div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.slice(0, 6).map((cat) => (
            <div
              key={cat.id}
              onClick={() => setCurrentView('category', cat.slug)}
              className="group cursor-pointer bg-white rounded-2xl overflow-hidden shadow-md border border-neutral-200 hover:border-[#D4AF37] transition duration-300 flex flex-col items-center p-4 text-center"
            >
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden mb-4 border-2 border-[#D4AF37]/40 group-hover:scale-105 transition duration-300">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="font-serif font-bold text-sm text-neutral-900 group-hover:text-[#996515] transition">{cat.name}</h3>
              <p className="text-[11px] text-neutral-500 mt-1 line-clamp-1">{cat.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Masterpieces */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#996515]">Exquisite Craftsmanship</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-neutral-900 mt-1">Featured Masterpieces</h2>
          </div>
          <button
            onClick={() => setCurrentView('shop')}
            className="text-sm font-bold text-[#996515] hover:underline flex items-center space-x-1"
          >
            <span>View All Catalogue</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.slice(0, 4).map((product) => {
            const isWishlisted = wishlistIds.includes(product.id);
            return (
              <div
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg border border-neutral-200 hover:border-[#D4AF37] transition duration-300 flex flex-col group relative"
              >
                {/* Image and Badges */}
                <div className="relative aspect-square overflow-hidden bg-neutral-100 cursor-pointer" onClick={() => onSelectProduct(product)}>
                  <img
                    src={product.images[0] || 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800'}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  {product.metal_type && (
                    <span className="absolute top-3 left-3 bg-[#0B0B0B] text-[#FAF9F5] text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider border border-[#D4AF37]/40">
                      {product.metal_type} {product.purity}
                    </span>
                  )}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(product);
                    }}
                    className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition ${isWishlisted ? 'bg-[#D4AF37] text-black' : 'bg-black/40 text-white hover:bg-black/60'}`}
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-black' : ''}`} />
                  </button>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-grow justify-between space-y-4">
                  <div className="cursor-pointer" onClick={() => onSelectProduct(product)}>
                    <h3 className="font-serif font-bold text-base text-neutral-900 group-hover:text-[#996515] transition line-clamp-1">{product.name}</h3>
                    <p className="text-xs text-neutral-500 mt-1 line-clamp-2">{product.description}</p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-neutral-100">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <span className="text-xs text-neutral-400 block">Final Price (Incl. GST)</span>
                        <span className="font-serif font-bold text-xl text-neutral-900">₹{product.pricing.finalPrice.toLocaleString()}</span>
                      </div>
                      <span className="text-xs text-emerald-600 font-medium bg-emerald-50 px-2 py-0.5 rounded">In Stock</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => onSelectProduct(product)}
                        className="w-full bg-neutral-100 hover:bg-neutral-200 text-neutral-900 font-medium py-2 rounded-xl text-xs transition"
                      >
                        Details
                      </button>
                      <button
                        onClick={() => onAddToCart(product)}
                        className="w-full bg-[#0B0B0B] hover:bg-neutral-800 text-[#FAF9F5] font-semibold py-2 rounded-xl text-xs transition flex items-center justify-center space-x-1"
                      >
                        <ShoppingBag className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>Add</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Brand Heritage Banner */}
      <div className="bg-[#0B0B0B] text-[#FAF9F5] py-20 border-y border-[#D4AF37]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D4AF37]">The Aurelia Standard</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#F5E6CA]">A Century of Uncompromised Luxury</h2>
            <p className="text-neutral-300 leading-relaxed text-sm sm:text-base">
              Founded on principles of extreme transparency, generational craftsmanship, and ethical sourcing, Aurelia Luxe presents masterpieces that transcend generations. Every diamond is certified by GIA/IGI, and every gold ornament carries the authentic BIS Hallmark stamp.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="border-l-2 border-[#D4AF37] pl-4">
                <p className="font-serif text-3xl font-bold text-[#FFD700]">100%</p>
                <p className="text-xs text-neutral-400 mt-1 uppercase">Certified Hallmarked Gold</p>
              </div>
              <div className="border-l-2 border-[#D4AF37] pl-4">
                <p className="font-serif text-3xl font-bold text-[#FFD700]">Lifetime</p>
                <p className="text-xs text-neutral-400 mt-1 uppercase">Buyback & Exchange</p>
              </div>
            </div>
          </div>
          <div className="relative rounded-3xl overflow-hidden border border-[#D4AF37]/40 shadow-2xl aspect-video lg:aspect-square">
            <img 
              src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=1000" 
              alt="Artisan craftsmanship" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Customer Testimonials */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#996515]">Client Experiences</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-neutral-900">Words From Our Patrons</h2>
          <div className="w-16 h-0.5 bg-[#D4AF37] mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl shadow-md border border-neutral-200 space-y-4">
            <div className="flex text-amber-500 space-x-1">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-500" />)}
            </div>
            <p className="text-sm text-neutral-700 italic">
              "The Maharani Kundan necklace set I ordered for my wedding exceeded all expectations. The brilliance of the polki diamonds and the transparent pricing breakdown made me a customer for life."
            </p>
            <div>
              <p className="font-serif font-bold text-neutral-900 text-sm">Ananya Singhania</p>
              <p className="text-xs text-neutral-500">Mumbai</p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-md border border-neutral-200 space-y-4">
            <div className="flex text-amber-500 space-x-1">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-500" />)}
            </div>
            <p className="text-sm text-neutral-700 italic">
              "Buying a solitaire engagement ring online can be daunting, but Aurelia Luxe’s GIA certification and secure insured shipping gave us 100% peace of mind. Absolutely breathtaking sparkle."
            </p>
            <div>
              <p className="font-serif font-bold text-neutral-900 text-sm">Vikram & Sneha Kapoor</p>
              <p className="text-xs text-neutral-500">Bangalore</p>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-md border border-neutral-200 space-y-4">
            <div className="flex text-amber-500 space-x-1">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-500" />)}
            </div>
            <p className="text-sm text-neutral-700 italic">
              "The live gold rate calculator is an amazing feature! I could verify exactly how much gold weight vs making charges I was paying. Immaculate customer service and packaging."
            </p>
            <div>
              <p className="font-serif font-bold text-neutral-900 text-sm">Dr. Rajeshwari Menon</p>
              <p className="text-xs text-neutral-500">Chennai</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};
