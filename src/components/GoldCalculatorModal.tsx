import React, { useState } from 'react';
import { X, Calculator, Sparkles, ShieldCheck } from 'lucide-react';

interface GoldCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: Record<string, string>;
}

export const GoldCalculatorModal: React.FC<GoldCalculatorModalProps> = ({ isOpen, onClose, settings }) => {
  const [metalType, setMetalType] = useState('Gold');
  const [purity, setPurity] = useState('22K');
  const [weight, setWeight] = useState<number>(15);
  const [makingCharges, setMakingCharges] = useState<number>(2500);
  const [stoneCharges, setStoneCharges] = useState<number>(0);

  if (!isOpen) return null;

  // Get rates
  let ratePerGram = Number(settings.gold_rate_22k) || 6650;
  if (metalType === 'Gold') {
    if (purity === '24K') ratePerGram = Number(settings.gold_rate_24k) || 7250;
    if (purity === '22K') ratePerGram = Number(settings.gold_rate_22k) || 6650;
    if (purity === '18K') ratePerGram = Number(settings.gold_rate_18k) || 5450;
  } else if (metalType === 'Silver') {
    ratePerGram = Number(settings.silver_rate) || 920;
  } else if (metalType === 'Platinum') {
    ratePerGram = 4500;
  }

  const metalValue = weight * ratePerGram;
  const subtotal = metalValue + Number(makingCharges) + Number(stoneCharges);
  const gstPct = Number(settings.gst_pct) || 3;
  const tax = subtotal * (gstPct / 100);
  const finalPrice = Math.round(subtotal + tax);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-[#FAF9F5] border border-[#D4AF37]/40 w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden text-[#1A1A1A] relative animate-in fade-in zoom-in duration-200">
        
        {/* Header */}
        <div className="bg-[#0B0B0B] text-[#FAF9F5] p-6 flex justify-between items-center border-b border-[#D4AF37]/30">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-xl bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/40">
              <Calculator className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-xl tracking-wide text-[#F5E6CA]">Live Jewellery Pricing Calculator</h3>
              <p className="text-xs text-neutral-400">Transparent BIS Hallmarked calculation based on live bullion rates</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="text-neutral-400 hover:text-white p-2 rounded-lg hover:bg-neutral-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1">Metal Type</label>
              <select 
                value={metalType} 
                onChange={(e) => {
                  setMetalType(e.target.value);
                  if (e.target.value === 'Silver') setPurity('925 Sterling');
                  else if (e.target.value === 'Platinum') setPurity('Platinum 950');
                  else setPurity('22K');
                }}
                className="w-full bg-white border border-neutral-300 rounded-xl px-4 py-2.5 text-sm font-medium focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="Gold">Gold</option>
                <option value="Silver">Silver</option>
                <option value="Platinum">Platinum</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1">Purity / Alloy</label>
              <select 
                value={purity} 
                onChange={(e) => setPurity(e.target.value)}
                className="w-full bg-white border border-neutral-300 rounded-xl px-4 py-2.5 text-sm font-medium focus:outline-none focus:border-[#D4AF37]"
              >
                {metalType === 'Gold' && (
                  <>
                    <option value="24K">24K (99.9% Pure)</option>
                    <option value="22K">22K (91.6% BIS Hallmarked)</option>
                    <option value="18K">18K (75.0% Gold)</option>
                  </>
                )}
                {metalType === 'Silver' && <option value="925 Sterling">925 Sterling Silver</option>}
                {metalType === 'Platinum' && <option value="Platinum 950">Platinum 950</option>}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1">Weight (Grams)</label>
              <input 
                type="number" 
                step="0.1" 
                min="0.1"
                value={weight} 
                onChange={(e) => setWeight(Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full bg-white border border-neutral-300 rounded-xl px-4 py-2.5 text-sm font-medium focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1">Current Bullion Rate</label>
              <div className="w-full bg-neutral-100 border border-neutral-200 rounded-xl px-4 py-2.5 text-sm font-bold text-[#996515]">
                ₹{ratePerGram.toLocaleString()} / gram
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1">Making Charges (₹)</label>
              <input 
                type="number" 
                value={makingCharges} 
                onChange={(e) => setMakingCharges(Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full bg-white border border-neutral-300 rounded-xl px-4 py-2.5 text-sm font-medium focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-600 mb-1">Stone & Diamond Charges (₹)</label>
              <input 
                type="number" 
                value={stoneCharges} 
                onChange={(e) => setStoneCharges(Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full bg-white border border-neutral-300 rounded-xl px-4 py-2.5 text-sm font-medium focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
          </div>

          {/* Breakdown Box */}
          <div className="bg-[#0B0B0B] text-[#FAF9F5] p-5 rounded-2xl border border-[#D4AF37]/30 space-y-3">
            <div className="flex justify-between text-sm text-neutral-300">
              <span>Metal Value ({weight}g × ₹{ratePerGram})</span>
              <span className="font-semibold text-white">₹{Math.round(metalValue).toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm text-neutral-300">
              <span>Craftsmanship & Making Charges</span>
              <span className="font-semibold text-white">₹{Number(makingCharges).toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm text-neutral-300">
              <span>Gemstone / Diamond Charges</span>
              <span className="font-semibold text-white">₹{Number(stoneCharges).toLocaleString()}</span>
            </div>
            <div className="border-t border-neutral-800 pt-2 flex justify-between text-sm text-neutral-300">
              <span>Applicable GST ({gstPct}%)</span>
              <span className="font-semibold text-white">₹{Math.round(tax).toLocaleString()}</span>
            </div>
            <div className="border-t border-neutral-800 pt-3 flex justify-between items-center">
              <span className="font-serif text-[#F5E6CA] text-base">Calculated Final Price</span>
              <span className="font-serif text-2xl font-bold text-[#FFD700]">₹{finalPrice.toLocaleString()}</span>
            </div>
          </div>

          <div className="flex items-center space-x-2 text-xs text-neutral-500 bg-amber-50 border border-amber-200 p-3 rounded-xl">
            <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
            <span>All Aurelia Luxe items are 100% BIS Hallmarked with certificate of authenticity and lifetime buyback guarantee.</span>
          </div>

        </div>

        {/* Footer */}
        <div className="bg-neutral-100 px-6 py-4 flex justify-end border-t border-neutral-200">
          <button 
            onClick={onClose}
            className="bg-[#0B0B0B] hover:bg-neutral-800 text-[#FAF9F5] px-6 py-2.5 rounded-xl font-medium text-sm transition shadow"
          >
            Close Calculator
          </button>
        </div>

      </div>
    </div>
  );
};
