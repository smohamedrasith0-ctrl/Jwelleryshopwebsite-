import React, { useState, useMemo } from 'react';
import { Product, Category } from '../types';
import { Heart, ShoppingBag, SlidersHorizontal, Search, Sparkles } from 'lucide-react';

interface ShopViewProps {
  products: Product[];
  categories: Category[];
  selectedCategorySlug?: string;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onSelectProduct: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  wishlistIds: number[];
  onAddToCart: (product: Product) => void;
}

export const ShopView: React.FC<ShopViewProps> = ({
  products,
  categories,
  selectedCategorySlug,
  searchQuery,
  setSearchQuery,
  onSelectProduct,
  onToggleWishlist,
  wishlistIds,
  onAddToCart
}) => {
  const [selectedMetal, setSelectedMetal] = useState<string>('All');
  const [selectedPurity, setSelectedPurity] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('latest');
  const [maxPrice, setMaxPrice] = useState<number>(500000);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Category filter
      if (selectedCategorySlug && selectedCategorySlug !== 'all') {
        const cat = categories.find(c => c.slug === selectedCategorySlug);
        if (cat && p.category_id !== cat.id) return false;
      }
      // Metal filter
      if (selectedMetal !== 'All' && p.metal_type !== selectedMetal) return false;
      // Purity filter
      if (selectedPurity !== 'All' && p.purity !== selectedPurity) return false;
      // Search query
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchesName = p.name.toLowerCase().includes(q);
        const matchesDesc = p.description.toLowerCase().includes(q);
        const matchesMetal = p.metal_type.toLowerCase().includes(q);
        if (!matchesName && !matchesDesc && !matchesMetal) return false;
      }
      // Price filter
      if (p.pricing.finalPrice > maxPrice) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.pricing.finalPrice - b.pricing.finalPrice;
      if (sortBy === 'price-high') return b.pricing.finalPrice - a.pricing.finalPrice;
      if (sortBy === 'bestselling') return (b.is_bestselling ? 1 : 0) - (a.is_bestselling ? 1 : 0);
      // default latest
      return b.id - a.id;
    });
  }, [products, categories, selectedCategorySlug, selectedMetal, selectedPurity, searchQuery, maxPrice, sortBy]);

  const currentCategoryName = selectedCategorySlug 
    ? categories.find(c => c.slug === selectedCategorySlug)?.name || 'Collection'
    : 'All Fine Collections';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Header Banner */}
      <div className="bg-[#0B0B0B] text-[#FAF9F5] p-8 sm:p-12 rounded-3xl border border-[#D4AF37]/30 flex flex-col sm:flex-row justify-between items-center gap-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#D4AF37]">Aurelia Luxe Catalogue</span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#F5E6CA] mt-2">{currentCategoryName}</h1>
          <p className="text-neutral-400 text-sm mt-2 max-w-xl">
            Discover {filteredProducts.length} certified masterpieces crafted with utmost precision, certified diamonds, and pure hallmarked metals.
          </p>
        </div>
        <div className="flex items-center space-x-3 bg-neutral-900 border border-neutral-700 px-4 py-2.5 rounded-2xl">
          <SlidersHorizontal className="w-4 h-4 text-[#D4AF37]" />
          <span className="text-sm font-medium">{filteredProducts.length} Items Available</span>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Filters Sidebar */}
        <div className="space-y-6 bg-white p-6 rounded-3xl border border-neutral-200 shadow-sm h-fit">
          <div className="flex justify-between items-center border-b border-neutral-100 pb-4">
            <h3 className="font-serif font-bold text-lg text-neutral-900">Filters</h3>
            <button
              onClick={() => {
                setSelectedMetal('All');
                setSelectedPurity('All');
                setMaxPrice(500000);
                setSearchQuery('');
              }}
              className="text-xs text-[#996515] font-semibold hover:underline"
            >
              Reset All
            </button>
          </div>

          {/* Search filter */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-neutral-600">Search</label>
            <div className="flex items-center bg-neutral-50 border border-neutral-300 rounded-xl px-3 py-2">
              <Search className="w-4 h-4 text-neutral-400 mr-2" />
              <input
                type="text"
                placeholder="Search jewellery..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-sm w-full focus:outline-none"
              />
            </div>
          </div>

          {/* Metal Type */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-neutral-600">Metal Type</label>
            <div className="grid grid-cols-2 gap-2">
              {['All', 'Gold', 'Diamond', 'Silver', 'Platinum'].map((metal) => (
                <button
                  key={metal}
                  onClick={() => setSelectedMetal(metal)}
                  className={`py-2 px-3 rounded-xl text-xs font-medium border transition ${selectedMetal === metal ? 'bg-[#0B0B0B] text-[#FAF9F5] border-[#0B0B0B]' : 'bg-neutral-50 text-neutral-700 border-neutral-200 hover:border-[#D4AF37]'}`}
                >
                  {metal}
                </button>
              ))}
            </div>
          </div>

          {/* Purity */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-neutral-600">Purity</label>
            <div className="grid grid-cols-2 gap-2">
              {['All', '24K', '22K', '18K', '925 Sterling'].map((purity) => (
                <button
                  key={purity}
                  onClick={() => setSelectedPurity(purity)}
                  className={`py-2 px-3 rounded-xl text-xs font-medium border transition ${selectedPurity === purity ? 'bg-[#0B0B0B] text-[#FAF9F5] border-[#0B0B0B]' : 'bg-neutral-50 text-neutral-700 border-neutral-200 hover:border-[#D4AF37]'}`}
                >
                  {purity}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-neutral-600">
              <span>Max Price</span>
              <span className="text-[#996515]">₹{maxPrice.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="1000"
              max="500000"
              step="5000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#D4AF37] cursor-pointer"
            />
          </div>

        </div>

        {/* Product Grid & Sorting */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Sorting Bar */}
          <div className="bg-white p-4 rounded-2xl border border-neutral-200 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-neutral-600">Showing <span className="font-bold text-neutral-900">{filteredProducts.length}</span> masterworks</p>
            
            <div className="flex items-center space-x-3">
              <span className="text-xs font-bold uppercase text-neutral-500">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-neutral-50 border border-neutral-300 rounded-xl px-4 py-2 text-sm font-medium focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="latest">Latest Arrivals</option>
                <option value="bestselling">Popularity / Bestsellers</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div className="bg-white p-16 rounded-3xl border border-neutral-200 text-center space-y-4">
              <Sparkles className="w-12 h-12 text-[#D4AF37] mx-auto animate-spin" />
              <h3 className="font-serif text-2xl font-bold text-neutral-900">No Masterpieces Found</h3>
              <p className="text-sm text-neutral-500 max-w-md mx-auto">
                We couldn't find any jewellery matching your selected filters. Try resetting the filters or searching for another term.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => {
                const isWishlisted = wishlistIds.includes(product.id);
                return (
                  <div
                    key={product.id}
                    className="bg-white rounded-2xl overflow-hidden shadow-md border border-neutral-200 hover:border-[#D4AF37] transition duration-300 flex flex-col group relative"
                  >
                    {/* Image and badges */}
                    <div className="relative aspect-square overflow-hidden bg-neutral-100 cursor-pointer" onClick={() => onSelectProduct(product)}>
                      <img
                        src={product.images[0] || 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800'}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />
                      <span className="absolute top-3 left-3 bg-[#0B0B0B] text-[#FAF9F5] text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider border border-[#D4AF37]/40">
                        {product.metal_type} {product.purity}
                      </span>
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
                          {product.stock <= 3 && product.stock > 0 ? (
                            <span className="text-xs text-amber-600 font-medium bg-amber-50 px-2 py-0.5 rounded">Only {product.stock} left</span>
                          ) : (
                            <span className="text-xs text-emerald-600 font-medium bg-emerald-50 px-2 py-0.5 rounded">In Stock</span>
                          )}
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <button
                            onClick={() => onSelectProduct(product)}
                            className="w-full bg-neutral-100 hover:bg-neutral-200 text-neutral-900 font-medium py-2 rounded-xl text-xs transition"
                          >
                            View Details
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
          )}

        </div>

      </div>

    </div>
  );
};
