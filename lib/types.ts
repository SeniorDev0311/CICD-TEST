export type OrderStatus =
  | 'pending'
  | 'processing'
  | 'shipped'
  | 'in_transit'
  | 'delivered'
  | 'cancelled';

export type OrderPriority = 'low' | 'normal' | 'high' | 'urgent';

export interface Address {
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  weight: number;
  price: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  pickupAddress: Address;
  deliveryAddress: Address;
  status: OrderStatus;
  priority: OrderPriority;
  items: OrderItem[];
  totalWeight: number;
  totalPrice: number;
  shippingCost: number;
  createdAt: string;
  updatedAt: string;
  estimatedDelivery: string;
  deliveredAt?: string;
  notes?: string;
  trackingNumber?: string;
}

export interface DashboardStats {
  totalOrders: number;
  pendingOrders: number;
  inTransitOrders: number;
  deliveredOrders: number;
  totalRevenue: number;
}
