import React, { useState } from 'react';
import { Product, User } from '../types';
import { Heart, ShoppingBag, ShieldCheck, Truck, RefreshCw, Star, Check, Award, ArrowLeft } from 'lucide-react';

interface ProductDetailViewProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product, size: string) => void;
  onBuyNow: (product: Product, size: string) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
  user: User | null;
  onAddReview: (productId: number, rating: number, comment: string, userName: string) => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  onBack,
  onAddToCart,
  onBuyNow,
  onToggleWishlist,
  isWishlisted,
  user,
  onAddReview
}) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes?.[0] || 'Standard');
  const [activeTab, setActiveTab] = useState<'breakdown' | 'details' | 'reviews'>('breakdown');

  // Review form state
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState<string>('');
  const [reviewSubmitted, setReviewSubmitted] = useState<boolean>(false);

  const images = product.images && product.images.length > 0 
    ? product.images 
    : ['https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800'];

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (comment.trim()) {
      onAddReview(product.id, rating, comment, user?.name || 'Verified Patron');
      setReviewSubmitted(true);
      setComment('');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Back button */}
      <button 
        onClick={onBack}
        className="flex items-center space-x-2 text-neutral-600 hover:text-black transition text-sm font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Collection</span>
      </button>

      {/* Main Product Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Gallery */}
        <div className="space-y-4">
          <div className="aspect-square rounded-3xl overflow-hidden bg-neutral-100 border border-neutral-200 shadow-xl relative">
            <img 
              src={images[selectedImageIndex]} 
              alt={product.name} 
              className="w-full h-full object-cover transition duration-300"
            />
            <button
              onClick={() => onToggleWishlist(product)}
              className={`absolute top-4 right-4 p-3 rounded-full backdrop-blur-md transition shadow-lg ${isWishlisted ? 'bg-[#D4AF37] text-black' : 'bg-black/40 text-white hover:bg-black/60'}`}
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-black' : ''}`} />
            </button>
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex space-x-4 overflow-x-auto pb-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition shrink-0 ${selectedImageIndex === idx ? 'border-[#D4AF37] shadow-md' : 'border-neutral-200 opacity-75 hover:opacity-100'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info & Pricing Breakdown */}
        <div className="space-y-6">
          
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <span className="bg-[#0B0B0B] text-[#FAF9F5] text-xs font-bold px-3 py-1 rounded-md uppercase tracking-wider border border-[#D4AF37]/40">
                {product.metal_type} • {product.purity}
              </span>
              {product.stock > 0 ? (
                <span className="bg-emerald-50 text-emerald-700 text-xs font-medium px-3 py-1 rounded-md flex items-center space-x-1">
                  <Check className="w-3.5 h-3.5" />
                  <span>In Stock ({product.stock} available)</span>
                </span>
              ) : (
                <span className="bg-rose-50 text-rose-700 text-xs font-medium px-3 py-1 rounded-md">
                  Out of Stock
                </span>
              )}
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-neutral-900">{product.name}</h1>
            <p className="text-sm text-neutral-600 mt-3 leading-relaxed">{product.description}</p>
          </div>

          {/* Price Box */}
          <div className="bg-[#0B0B0B] text-[#FAF9F5] p-6 rounded-3xl border border-[#D4AF37]/30 space-y-3">
            <div className="flex justify-between items-baseline">
              <span className="text-xs text-neutral-400 uppercase tracking-widest">Final Price (Inclusive of 3% GST)</span>
              <span className="text-xs text-[#D4AF37] bg-[#D4AF37]/10 px-2.5 py-1 rounded-full border border-[#D4AF37]/30">BIS Hallmarked</span>
            </div>
            <div className="flex items-baseline space-x-4">
              <span className="font-serif text-4xl font-bold text-[#FFD700]">₹{product.pricing.finalPrice.toLocaleString()}</span>
              {product.discount_price > 0 && (
                <span className="text-lg text-neutral-400 line-through">₹{(product.pricing.finalPrice + product.discount_price).toLocaleString()}</span>
              )}
            </div>
          </div>

          {/* Size Selection */}
          {product.sizes && product.sizes.length > 0 && product.sizes[0] !== 'Standard' && (
            <div className="space-y-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">Select Size / Length</label>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-2.5 px-5 rounded-xl text-sm font-medium border transition ${selectedSize === size ? 'bg-[#0B0B0B] text-[#FAF9F5] border-[#0B0B0B]' : 'bg-white text-neutral-800 border-neutral-300 hover:border-[#D4AF37]'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-4 pt-4">
            <button
              onClick={() => onAddToCart(product, selectedSize)}
              disabled={product.stock <= 0}
              className="w-full bg-[#0B0B0B] hover:bg-neutral-800 disabled:bg-neutral-300 text-[#FAF9F5] font-bold py-4 rounded-2xl shadow-xl transition flex items-center justify-center space-x-2 text-sm uppercase tracking-wider"
            >
              <ShoppingBag className="w-4 h-4 text-[#D4AF37]" />
              <span>Add to Cart</span>
            </button>
            <button
              onClick={() => onBuyNow(product, selectedSize)}
              disabled={product.stock <= 0}
              className="w-full gold-gradient text-black font-bold py-4 rounded-2xl shadow-xl hover:opacity-95 transition flex items-center justify-center space-x-2 text-sm uppercase tracking-wider"
            >
              <span>Buy Now</span>
            </button>
          </div>

          {/* Trust Guarantees */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-neutral-200">
            <div className="flex items-center space-x-3">
              <ShieldCheck className="w-6 h-6 text-[#996515] shrink-0" />
              <span className="text-xs text-neutral-600 font-medium">100% BIS Hallmarked</span>
            </div>
            <div className="flex items-center space-x-3">
              <Truck className="w-6 h-6 text-[#996515] shrink-0" />
              <span className="text-xs text-neutral-600 font-medium">Insured Express Delivery</span>
            </div>
            <div className="flex items-center space-x-3">
              <RefreshCw className="w-6 h-6 text-[#996515] shrink-0" />
              <span className="text-xs text-neutral-600 font-medium">Lifetime Exchange</span>
            </div>
          </div>

        </div>

      </div>

      {/* Tabs Section: Detailed Price Breakdown, Specifications, Reviews */}
      <div className="bg-white rounded-3xl border border-neutral-200 shadow-sm overflow-hidden mt-12">
        <div className="flex border-b border-neutral-200 bg-neutral-50">
          <button
            onClick={() => setActiveTab('breakdown')}
            className={`flex-1 py-4 text-center text-sm font-bold tracking-wider uppercase transition ${activeTab === 'breakdown' ? 'bg-white text-[#996515] border-b-2 border-[#D4AF37]' : 'text-neutral-500 hover:text-black'}`}
          >
            Transparent Price Breakdown
          </button>
          <button
            onClick={() => setActiveTab('details')}
            className={`flex-1 py-4 text-center text-sm font-bold tracking-wider uppercase transition ${activeTab === 'details' ? 'bg-white text-[#996515] border-b-2 border-[#D4AF37]' : 'text-neutral-500 hover:text-black'}`}
          >
            Product Specifications
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`flex-1 py-4 text-center text-sm font-bold tracking-wider uppercase transition ${activeTab === 'reviews' ? 'bg-white text-[#996515] border-b-2 border-[#D4AF37]' : 'text-neutral-500 hover:text-black'}`}
          >
            Customer Reviews ({product.reviews?.length || 0})
          </button>
        </div>

        <div className="p-8">
          {activeTab === 'breakdown' && (
            <div className="max-w-2xl mx-auto space-y-4">
              <h3 className="font-serif text-xl font-bold text-neutral-900 mb-6 text-center">Detailed Component Cost Breakdown</h3>
              <div className="space-y-3 bg-neutral-50 p-6 rounded-2xl border border-neutral-200">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-600">Metal Weight ({product.weight_grams}g)</span>
                  <span className="font-bold text-neutral-900">₹{product.pricing.metalValue.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-600">Craftsmanship & Making Charges</span>
                  <span className="font-bold text-neutral-900">₹{product.pricing.makingCharges.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-600">Diamond & Gemstone Charges</span>
                  <span className="font-bold text-neutral-900">₹{product.pricing.stoneCharges.toLocaleString()}</span>
                </div>
                <div className="border-t border-neutral-300 pt-3 flex justify-between text-sm font-semibold">
                  <span className="text-neutral-800">Subtotal</span>
                  <span className="text-neutral-900">₹{product.pricing.subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-600">Applicable GST (3%)</span>
                  <span className="font-bold text-neutral-900">₹{product.pricing.tax.toLocaleString()}</span>
                </div>
                <div className="border-t border-neutral-300 pt-4 flex justify-between items-center">
                  <span className="font-serif font-bold text-lg text-[#996515]">Final Price</span>
                  <span className="font-serif font-extrabold text-2xl text-neutral-900">₹{product.pricing.finalPrice.toLocaleString()}</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'details' && (
            <div className="max-w-2xl mx-auto grid grid-cols-2 gap-6">
              <div className="bg-neutral-50 p-4 rounded-2xl border border-neutral-200">
                <p className="text-xs text-neutral-500 uppercase">Metal Type</p>
                <p className="font-serif font-bold text-neutral-900 mt-1">{product.metal_type}</p>
              </div>
              <div className="bg-neutral-50 p-4 rounded-2xl border border-neutral-200">
                <p className="text-xs text-neutral-500 uppercase">Gold / Metal Purity</p>
                <p className="font-serif font-bold text-neutral-900 mt-1">{product.purity}</p>
              </div>
              <div className="bg-neutral-50 p-4 rounded-2xl border border-neutral-200">
                <p className="text-xs text-neutral-500 uppercase">Net Weight</p>
                <p className="font-serif font-bold text-neutral-900 mt-1">{product.weight_grams} grams</p>
              </div>
              <div className="bg-neutral-50 p-4 rounded-2xl border border-neutral-200">
                <p className="text-xs text-neutral-500 uppercase">Diamond Details</p>
                <p className="font-serif font-bold text-neutral-900 mt-1">{product.diamond_carat ? `${product.diamond_carat} ct` : 'None'} - {product.diamond_details || 'N/A'}</p>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="max-w-3xl mx-auto space-y-8">
              <div className="space-y-6">
                {product.reviews && product.reviews.length > 0 ? (
                  product.reviews.map((rev) => (
                    <div key={rev.id} className="bg-neutral-50 p-6 rounded-2xl border border-neutral-200 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-serif font-bold text-neutral-900">{rev.user_name}</span>
                        <div className="flex text-amber-500 space-x-1">
                          {[...Array(rev.rating || 5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-500" />)}
                        </div>
                      </div>
                      <p className="text-sm text-neutral-700">{rev.comment}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-sm text-neutral-500 py-6">No reviews yet. Be the first to review this masterpiece!</p>
                )}
              </div>

              {/* Add Review Form */}
              <div className="bg-[#FAF9F5] p-8 rounded-3xl border border-[#D4AF37]/40 space-y-4">
                <h4 className="font-serif text-lg font-bold text-neutral-900">Write a Review</h4>
                {reviewSubmitted ? (
                  <div className="bg-emerald-50 text-emerald-800 p-4 rounded-xl text-sm font-medium text-center">
                    Thank you! Your review has been published successfully.
                  </div>
                ) : (
                  <form onSubmit={handleSubmitReview} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1">Rating</label>
                      <select
                        value={rating}
                        onChange={(e) => setRating(Number(e.target.value))}
                        className="w-full bg-white border border-neutral-300 rounded-xl px-4 py-2.5 text-sm font-medium focus:outline-none focus:border-[#D4AF37]"
                      >
                        <option value={5}>5 Stars - Exceptional Masterpiece</option>
                        <option value={4}>4 Stars - Exquisite Quality</option>
                        <option value={3}>3 Stars - Good</option>
                        <option value={2}>2 Stars - Fair</option>
                        <option value={1}>1 Star - Poor</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-1">Your Comment</label>
                      <textarea
                        rows={3}
                        placeholder="Share your experience with the craftsmanship and brilliance..."
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        required
                        className="w-full bg-white border border-neutral-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#D4AF37]"
                      ></textarea>
                    </div>
                    <button
                      type="submit"
                      className="bg-[#0B0B0B] hover:bg-neutral-800 text-[#FAF9F5] font-bold px-6 py-3 rounded-xl text-sm transition"
                    >
                      Submit Review
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

    </div>
  );
};
