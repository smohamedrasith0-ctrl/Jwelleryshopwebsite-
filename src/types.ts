export interface ProductPricing {
  metalValue: number;
  makingCharges: number;
  stoneCharges: number;
  subtotal: number;
  tax: number;
  finalPrice: number;
}

export interface ProductReview {
  id: number;
  product_id: number;
  user_id?: number;
  user_name: string;
  rating: number;
  comment: string;
  created_at: string;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  category_id: number;
  metal_type: string;
  purity: string;
  weight_grams: number;
  diamond_carat: number;
  diamond_details: string;
  making_charges: number;
  stone_charges: number;
  fixed_price: number;
  is_pricing_formula: boolean;
  discount_price: number;
  stock: number;
  is_featured: boolean;
  is_bestselling: boolean;
  images: string[];
  sizes: string[];
  created_at: string;
  pricing: ProductPricing;
  reviews?: ProductReview[];
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  image: string;
  description: string;
}

export interface CartItem {
  cartId?: number;
  product: Product;
  quantity: number;
  size: string;
  metalPurity: string;
}

export interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  size: string;
  image: string;
  metal_type: string;
  purity: string;
}

export interface Order {
  id: number;
  order_number: string;
  user_id?: number;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  shipping_address: {
    fullName: string;
    phone: string;
    addressLine1: string;
    city: string;
    state: string;
    pincode: string;
  };
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  payment_method: string;
  payment_status: string;
  order_status: 'Pending' | 'Confirmed' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  tracking_number: string;
  created_at: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'customer' | 'admin';
  phone?: string;
}

export interface Banner {
  id: number;
  title: string;
  subtitle: string;
  image_url: string;
  button_text: string;
  button_link: string;
  is_active: boolean;
}
