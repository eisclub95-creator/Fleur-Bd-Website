export interface Product {
  id: string;
  _id?: string;
  name: string;
  slug: string;
  category: 'jewelry' | 'bangles' | 'fashion' | 'nails' | 'accessories';
  description: string;
  price: number;
  compareAtPrice?: number;
  stock: number;
  images: { url: string; publicId: string }[];
  featured: boolean;
  active: boolean;
  tags: string[];
  instagramUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  id: string;
  _id?: string;
  orderNumber: string;
  customer: {
    name: string;
    phone: string;
    address: string;
    notes?: string;
  };
  items: {
    productId: string;
    name: string;
    price: number;
    qty: number;
    image: string;
  }[];
  subtotal: number;
  deliveryCharge: number;
  total: number;
  paymentMethod: 'COD' | 'bKash' | 'Nagad' | 'Bank';
  transactionId?: string;
  status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
}

export interface StoreSettings {
  storeName: string;
  tagline: string;
  whatsapp: string;
  bkashNumber: string;
  nagadNumber: string;
  bankName: string;
  bankAccountName: string;
  bankAccountNumber: string;
  bankRoutingNumber: string;
  freeDeliveryAbove: number;
  flatDeliveryCharge: number;
  announcementText: string;
  announcementActive: boolean;
}
