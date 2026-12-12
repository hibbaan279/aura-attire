export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: 'oversized-tshirts' | 'graphic-tees' | 'essentials' | 'exclusive-drops';
  categoryName: string;
  images: string[];
  sizes: ('S' | 'M' | 'L' | 'XL' | 'XXL')[];
  inStock: boolean;
  stockCount: number;
  badge?: 'NEW ARRIVAL' | 'BEST SELLER' | 'EXCLUSIVE DROP' | 'LIMITED EDITION';
  isFeatured?: boolean;
  isNewArrival?: boolean;
  fabric: string;
  fit: string;
  gsm: string;
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  size: 'S' | 'M' | 'L' | 'XL' | 'XXL';
  quantity: number;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  size: string;
  image: string;
}

export type OrderStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Processing'
  | 'Shipped'
  | 'Delivered'
  | 'Cancelled'
  | 'Returned';

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: {
    address: string;
    city: string;
    state: string;
    postalCode: string;
    landmark?: string;
  };
  items: OrderItem[];
  subtotal: number;
  shippingCharge: number;
  discount: number;
  total: number;
  couponCode?: string;
  paymentMethod: 'COD' | 'Razorpay' | 'UPI';
  paymentStatus: 'Pending' | 'Paid' | 'Failed' | 'Refunded';
  orderStatus: OrderStatus;
  trackingNumber?: string;
  courierName?: string;
  createdAt: string;
  notes?: string;
}

export interface SiteSettings {
  announcementText: string;
  isAnnouncementActive: boolean;
  heroHeadline: string;
  heroSupportingText: string;
  heroButtonText: string;
  shippingCharge: number;
  freeShippingThreshold: number;
  codEnabled: boolean;
  maintenanceMode: boolean;
  instagramHandle: string;
  contactEmail: string;
  contactPhone: string;
  storeAddress: string;
}

export interface Coupon {
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderValue: number;
  maxDiscount?: number;
  isActive: boolean;
}
