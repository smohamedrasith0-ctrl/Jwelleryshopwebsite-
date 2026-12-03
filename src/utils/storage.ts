import { Product, Category, Banner, Order, User } from '../types';

const INITIAL_SETTINGS: Record<string, string> = {
  gold_rate_24k: '7250',
  gold_rate_22k: '6650',
  gold_rate_18k: '5450',
  silver_rate: '920',
  gst_pct: '3',
  shipping_charge: '0',
  store_name: 'Aurelia Luxe',
  whatsapp: '+919876543210',
  support_email: 'concierge@aurelialuxe.com',
  banner_title: 'The Royal Heritage Collection',
  banner_subtitle: 'Exquisite 22K Gold & Certified VVS Diamonds crafted for eternity.',
  admin_password: 'admin123'
};

const INITIAL_CATEGORIES: Category[] = [
  { id: 1, name: 'Gold Jewellery', slug: 'gold-jewellery', image: 'https://images.unsplash.com/photo-1611591475280-49658e3f9408?auto=format&fit=crop&q=80&w=800', description: 'Timeless 22K and 18K gold masterworks' },
  { id: 2, name: 'Diamond Jewellery', slug: 'diamond-jewellery', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800', description: 'Certified VVS solitaire and pave diamonds' },
  { id: 3, name: 'Silver Jewellery', slug: 'silver-jewellery', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800', description: 'Sterling 925 silver contemporary elegance' },
  { id: 4, name: 'Platinum Jewellery', slug: 'platinum-jewellery', image: 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&q=80&w=800', description: 'Pure platinum rings and bands for vows' },
  { id: 5, name: 'Gold Chains', slug: 'gold-chains', image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&q=80&w=800', description: 'Handcrafted heavy and delicate gold chains' },
  { id: 6, name: 'Necklaces', slug: 'necklaces', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800', description: 'Statement bridal necklaces and choker sets' },
  { id: 7, name: 'Earrings', slug: 'earrings', image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&q=80&w=800', description: 'Jhumkas, drops, studs, and chandeliers' },
  { id: 8, name: 'Rings', slug: 'rings', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800', description: 'Engagement rings, cocktail rings & bands' },
  { id: 9, name: 'Bangles & Bracelets', slug: 'bangles-bracelets', image: 'https://images.unsplash.com/photo-1611591475280-49658e3f9408?auto=format&fit=crop&q=80&w=800', description: 'Traditional kadas and delicate tennis bracelets' },
  { id: 10, name: 'Wedding Jewellery', slug: 'wedding-jewellery', image: 'https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?auto=format&fit=crop&q=80&w=800', description: 'Complete bridal sets for your special day' },
  { id: 11, name: "Men's Jewellery", slug: 'mens-jewellery', image: 'https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&q=80&w=800', description: 'Executive rings, chains, and bracelets for men' },
  { id: 12, name: "Children's Jewellery", slug: 'children-jewellery', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800', description: 'Safe, gentle and delightful gold pieces for kids' }
];

const INITIAL_PRODUCTS: any[] = [
  {
    id: 1,
    name: 'Maharani Kundan Diamond Necklace Set',
    slug: 'maharani-kundan-diamond-necklace-set',
    description: 'An exquisite masterpiece crafted in 22K yellow gold adorned with uncut polki diamonds, emerald drops, and intricate kundan setting.',
    category_id: 6,
    metal_type: 'Gold',
    purity: '22K',
    weight_grams: 48.5,
    diamond_carat: 2.4,
    diamond_details: 'VVS-EF Certified Polki & Emeralds',
    making_charges: 12000,
    stone_charges: 8500,
    fixed_price: 0,
    is_pricing_formula: true,
    discount_price: 0,
    stock: 5,
    is_featured: true,
    is_bestselling: true,
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1611591475280-49658e3f9408?auto=format&fit=crop&q=80&w=800'
    ],
    sizes: ['Standard']
  },
  {
    id: 2,
    name: 'Solitaire Diamond Engagement Ring',
    slug: 'solitaire-diamond-engagement-ring',
    description: 'A breathtaking 1.5 carat certified VVS1 solitaire diamond set in pure 18K white gold with pave shoulder diamonds.',
    category_id: 8,
    metal_type: 'Diamond',
    purity: '18K',
    weight_grams: 4.2,
    diamond_carat: 1.5,
    diamond_details: 'GIA Certified 1.5ct VVS1 Ex/Ex/Ex',
    making_charges: 4500,
    stone_charges: 15000,
    fixed_price: 0,
    is_pricing_formula: true,
    discount_price: 0,
    stock: 8,
    is_featured: true,
    is_bestselling: true,
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&q=80&w=800'
    ],
    sizes: ['US 6', 'US 7', 'US 8', 'US 9']
  },
  {
    id: 3,
    name: 'Royal Antique Gold Bangles (Set of 4)',
    slug: 'royal-antique-gold-bangles',
    description: 'Traditional Temple-inspired 22K gold kadas with detailed goddess motifs and antique matte finish.',
    category_id: 9,
    metal_type: 'Gold',
    purity: '22K',
    weight_grams: 36.0,
    diamond_carat: 0,
    diamond_details: 'None',
    making_charges: 8500,
    stone_charges: 0,
    fixed_price: 0,
    is_pricing_formula: true,
    discount_price: 0,
    stock: 6,
    is_featured: true,
    is_bestselling: false,
    images: [
      'https://images.unsplash.com/photo-1611591475280-49658e3f9408?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&q=80&w=800'
    ],
    sizes: ['2.4 (Medium)', '2.6 (Large)', '2.8 (Extra Large)']
  },
  {
    id: 4,
    name: 'Platinum Eternity Wedding Band',
    slug: 'platinum-eternity-wedding-band',
    description: 'Channel set brilliant round diamonds spanning the entire circumference of a pure 950 platinum band.',
    category_id: 4,
    metal_type: 'Platinum',
    purity: 'Platinum 950',
    weight_grams: 6.8,
    diamond_carat: 0.75,
    diamond_details: 'VS clarity round diamonds 0.75ct total',
    making_charges: 3000,
    stone_charges: 7500,
    fixed_price: 0,
    is_pricing_formula: true,
    discount_price: 0,
    stock: 12,
    is_featured: false,
    is_bestselling: true,
    images: [
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800'
    ],
    sizes: ['US 6', 'US 7', 'US 8', 'US 10']
  }
];

export function getStoredSettings(): Record<string, string> {
  try {
    const data = localStorage.getItem('aurelia_settings');
    return data ? JSON.parse(data) : INITIAL_SETTINGS;
  } catch {
    return INITIAL_SETTINGS;
  }
}

export function saveStoredSettings(settings: Record<string, string>) {
  localStorage.setItem('aurelia_settings', JSON.stringify(settings));
}

export function getStoredCategories(): Category[] {
  try {
    const data = localStorage.getItem('aurelia_categories');
    return data ? JSON.parse(data) : INITIAL_CATEGORIES;
  } catch {
    return INITIAL_CATEGORIES;
  }
}

export function getStoredProducts(): any[] {
  try {
    const data = localStorage.getItem('aurelia_products');
    return data ? JSON.parse(data) : INITIAL_PRODUCTS;
  } catch {
    return INITIAL_PRODUCTS;
  }
}

export function saveStoredProducts(products: any[]) {
  localStorage.setItem('aurelia_products', JSON.stringify(products));
}

export function getStoredOrders(): Order[] {
  try {
    const data = localStorage.getItem('aurelia_orders');
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveStoredOrders(orders: Order[]) {
  localStorage.setItem('aurelia_orders', JSON.stringify(orders));
}
