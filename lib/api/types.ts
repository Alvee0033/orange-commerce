export interface ApiOrderItem {
  productId: string;
  quantity: number;
  unitPrice: number;
}

export interface ApiAddress {
  fullName: string;
  line1: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone: string;
}

export interface OrderDetail {
  id: string;
  orderNumber: string;
  userId: string;
  items: ApiOrderItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  status: string;
  paymentStatus: string;
  shipmentStatus: string;
  couponCode?: string;
  shippingAddress: ApiAddress;
  createdAt: string;
}

export interface ShipmentTrackResult {
  id: string;
  orderId: string;
  carrier: string;
  trackingNumber: string;
  status: string;
  estimatedDelivery: string;
  address: ApiAddress;
}

export interface Offer {
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  isActive: boolean;
  minOrderAmount: number;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  publishedAt: string;
  coverImage: string;
}
