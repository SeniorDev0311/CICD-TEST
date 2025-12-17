import { Order, DashboardStats } from './types';

export const mockOrders: Order[] = [
  {
    id: '1',
    orderNumber: 'ORD-2024-001',
    customerName: 'John Smith',
    customerEmail: 'john.smith@email.com',
    customerPhone: '+1 (555) 123-4567',
    pickupAddress: {
      street: '123 Warehouse Ave',
      city: 'Los Angeles',
      state: 'CA',
      postalCode: '90001',
      country: 'USA',
    },
    deliveryAddress: {
      street: '456 Main Street',
      city: 'San Francisco',
      state: 'CA',
      postalCode: '94102',
      country: 'USA',
    },
    status: 'in_transit',
    priority: 'high',
    items: [
      { id: '1', name: 'Electronics Package', quantity: 2, weight: 5.5, price: 299.99 },
      { id: '2', name: 'Accessories Box', quantity: 1, weight: 1.2, price: 49.99 },
    ],
    totalWeight: 12.2,
    totalPrice: 649.97,
    shippingCost: 45.00,
    createdAt: '2024-12-10T10:30:00Z',
    updatedAt: '2024-12-15T14:20:00Z',
    estimatedDelivery: '2024-12-18T18:00:00Z',
    trackingNumber: 'TRK1234567890',
    notes: 'Handle with care - fragile electronics',
  },
  {
    id: '2',
    orderNumber: 'ORD-2024-002',
    customerName: 'Sarah Johnson',
    customerEmail: 'sarah.j@email.com',
    customerPhone: '+1 (555) 234-5678',
    pickupAddress: {
      street: '789 Distribution Center',
      city: 'Chicago',
      state: 'IL',
      postalCode: '60601',
      country: 'USA',
    },
    deliveryAddress: {
      street: '321 Oak Lane',
      city: 'Milwaukee',
      state: 'WI',
      postalCode: '53202',
      country: 'USA',
    },
    status: 'pending',
    priority: 'normal',
    items: [
      { id: '3', name: 'Furniture Set', quantity: 1, weight: 45.0, price: 899.00 },
    ],
    totalWeight: 45.0,
    totalPrice: 899.00,
    shippingCost: 120.00,
    createdAt: '2024-12-14T09:15:00Z',
    updatedAt: '2024-12-14T09:15:00Z',
    estimatedDelivery: '2024-12-22T12:00:00Z',
  },
  {
    id: '3',
    orderNumber: 'ORD-2024-003',
    customerName: 'Mike Davis',
    customerEmail: 'mike.davis@email.com',
    customerPhone: '+1 (555) 345-6789',
    pickupAddress: {
      street: '555 Shipping Hub',
      city: 'Dallas',
      state: 'TX',
      postalCode: '75201',
      country: 'USA',
    },
    deliveryAddress: {
      street: '888 Commerce Blvd',
      city: 'Houston',
      state: 'TX',
      postalCode: '77001',
      country: 'USA',
    },
    status: 'delivered',
    priority: 'low',
    items: [
      { id: '4', name: 'Office Supplies', quantity: 5, weight: 2.0, price: 25.00 },
      { id: '5', name: 'Paper Reams', quantity: 10, weight: 5.0, price: 8.99 },
    ],
    totalWeight: 60.0,
    totalPrice: 214.90,
    shippingCost: 35.00,
    createdAt: '2024-12-05T11:00:00Z',
    updatedAt: '2024-12-12T16:45:00Z',
    estimatedDelivery: '2024-12-12T18:00:00Z',
    deliveredAt: '2024-12-12T15:30:00Z',
    trackingNumber: 'TRK0987654321',
  },
  {
    id: '4',
    orderNumber: 'ORD-2024-004',
    customerName: 'Emily Chen',
    customerEmail: 'emily.chen@email.com',
    customerPhone: '+1 (555) 456-7890',
    pickupAddress: {
      street: '100 Tech Park',
      city: 'Seattle',
      state: 'WA',
      postalCode: '98101',
      country: 'USA',
    },
    deliveryAddress: {
      street: '200 Innovation Dr',
      city: 'Portland',
      state: 'OR',
      postalCode: '97201',
      country: 'USA',
    },
    status: 'processing',
    priority: 'urgent',
    items: [
      { id: '6', name: 'Server Equipment', quantity: 1, weight: 25.0, price: 2500.00 },
      { id: '7', name: 'Network Cables', quantity: 20, weight: 3.0, price: 15.00 },
    ],
    totalWeight: 28.0,
    totalPrice: 2800.00,
    shippingCost: 150.00,
    createdAt: '2024-12-16T08:00:00Z',
    updatedAt: '2024-12-16T10:30:00Z',
    estimatedDelivery: '2024-12-17T14:00:00Z',
    trackingNumber: 'TRK5678901234',
    notes: 'URGENT - Critical IT equipment needed for server migration',
  },
  {
    id: '5',
    orderNumber: 'ORD-2024-005',
    customerName: 'Robert Wilson',
    customerEmail: 'r.wilson@email.com',
    customerPhone: '+1 (555) 567-8901',
    pickupAddress: {
      street: '777 Logistics Way',
      city: 'Phoenix',
      state: 'AZ',
      postalCode: '85001',
      country: 'USA',
    },
    deliveryAddress: {
      street: '999 Desert Rd',
      city: 'Tucson',
      state: 'AZ',
      postalCode: '85701',
      country: 'USA',
    },
    status: 'shipped',
    priority: 'normal',
    items: [
      { id: '8', name: 'Industrial Parts', quantity: 3, weight: 15.0, price: 450.00 },
    ],
    totalWeight: 45.0,
    totalPrice: 1350.00,
    shippingCost: 75.00,
    createdAt: '2024-12-13T14:30:00Z',
    updatedAt: '2024-12-15T09:00:00Z',
    estimatedDelivery: '2024-12-19T16:00:00Z',
    trackingNumber: 'TRK2468013579',
  },
  {
    id: '6',
    orderNumber: 'ORD-2024-006',
    customerName: 'Lisa Anderson',
    customerEmail: 'lisa.a@email.com',
    customerPhone: '+1 (555) 678-9012',
    pickupAddress: {
      street: '333 Retail Center',
      city: 'Miami',
      state: 'FL',
      postalCode: '33101',
      country: 'USA',
    },
    deliveryAddress: {
      street: '444 Beach Blvd',
      city: 'Tampa',
      state: 'FL',
      postalCode: '33601',
      country: 'USA',
    },
    status: 'cancelled',
    priority: 'low',
    items: [
      { id: '9', name: 'Clothing Bundle', quantity: 1, weight: 3.0, price: 199.00 },
    ],
    totalWeight: 3.0,
    totalPrice: 199.00,
    shippingCost: 15.00,
    createdAt: '2024-12-11T16:00:00Z',
    updatedAt: '2024-12-12T10:00:00Z',
    estimatedDelivery: '2024-12-16T12:00:00Z',
    notes: 'Cancelled by customer - duplicate order',
  },
  {
    id: '7',
    orderNumber: 'ORD-2024-007',
    customerName: 'David Brown',
    customerEmail: 'd.brown@email.com',
    customerPhone: '+1 (555) 789-0123',
    pickupAddress: {
      street: '222 Manufacturing Plant',
      city: 'Detroit',
      state: 'MI',
      postalCode: '48201',
      country: 'USA',
    },
    deliveryAddress: {
      street: '111 Assembly Line Rd',
      city: 'Cleveland',
      state: 'OH',
      postalCode: '44101',
      country: 'USA',
    },
    status: 'in_transit',
    priority: 'high',
    items: [
      { id: '10', name: 'Auto Parts', quantity: 10, weight: 8.0, price: 75.00 },
      { id: '11', name: 'Engine Components', quantity: 2, weight: 20.0, price: 350.00 },
    ],
    totalWeight: 120.0,
    totalPrice: 1450.00,
    shippingCost: 200.00,
    createdAt: '2024-12-14T07:00:00Z',
    updatedAt: '2024-12-16T11:00:00Z',
    estimatedDelivery: '2024-12-18T10:00:00Z',
    trackingNumber: 'TRK1357924680',
  },
  {
    id: '8',
    orderNumber: 'ORD-2024-008',
    customerName: 'Jennifer Martinez',
    customerEmail: 'j.martinez@email.com',
    customerPhone: '+1 (555) 890-1234',
    pickupAddress: {
      street: '666 Food Distribution',
      city: 'Denver',
      state: 'CO',
      postalCode: '80201',
      country: 'USA',
    },
    deliveryAddress: {
      street: '777 Restaurant Row',
      city: 'Boulder',
      state: 'CO',
      postalCode: '80301',
      country: 'USA',
    },
    status: 'delivered',
    priority: 'urgent',
    items: [
      { id: '12', name: 'Perishable Goods', quantity: 1, weight: 30.0, price: 500.00 },
    ],
    totalWeight: 30.0,
    totalPrice: 500.00,
    shippingCost: 85.00,
    createdAt: '2024-12-15T05:00:00Z',
    updatedAt: '2024-12-15T18:00:00Z',
    estimatedDelivery: '2024-12-15T14:00:00Z',
    deliveredAt: '2024-12-15T13:45:00Z',
    trackingNumber: 'TRK9876543210',
    notes: 'Temperature controlled shipment - requires refrigeration',
  },
];

export function getOrderById(id: string): Order | undefined {
  return mockOrders.find((order) => order.id === id);
}

export function getOrdersByStatus(status: string): Order[] {
  if (status === 'all') return mockOrders;
  return mockOrders.filter((order) => order.status === status);
}

export function getDashboardStats(): DashboardStats {
  return {
    totalOrders: mockOrders.length,
    pendingOrders: mockOrders.filter((o) => o.status === 'pending' || o.status === 'processing').length,
    inTransitOrders: mockOrders.filter((o) => o.status === 'shipped' || o.status === 'in_transit').length,
    deliveredOrders: mockOrders.filter((o) => o.status === 'delivered').length,
    totalRevenue: mockOrders
      .filter((o) => o.status !== 'cancelled')
      .reduce((sum, o) => sum + o.totalPrice + o.shippingCost, 0),
  };
}

export function searchOrders(query: string): Order[] {
  const lowerQuery = query.toLowerCase();
  return mockOrders.filter(
    (order) =>
      order.orderNumber.toLowerCase().includes(lowerQuery) ||
      order.customerName.toLowerCase().includes(lowerQuery) ||
      order.customerEmail.toLowerCase().includes(lowerQuery) ||
      order.trackingNumber?.toLowerCase().includes(lowerQuery)
  );
}
