# Order Management Dashboard - Implementation Plan

## Overview
Build a logistics order management dashboard with Next.js 16, TypeScript, and Tailwind CSS 4.

---

## Features

### Core Functionality
1. **Order List View** - Table with all orders, filtering, sorting, search
2. **Order Details** - View complete order information
3. **Order Status Management** - Update order status (Pending → Processing → Shipped → Delivered)
4. **Create/Edit Orders** - Forms to add new orders or modify existing
5. **Dashboard Overview** - Key metrics and statistics

### Order Data Model
```typescript
interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;

  // Addresses
  pickupAddress: Address;
  deliveryAddress: Address;

  // Order details
  status: 'pending' | 'processing' | 'shipped' | 'in_transit' | 'delivered' | 'cancelled';
  priority: 'low' | 'normal' | 'high' | 'urgent';

  // Items & pricing
  items: OrderItem[];
  totalWeight: number;
  totalPrice: number;
  shippingCost: number;

  // Dates
  createdAt: Date;
  updatedAt: Date;
  estimatedDelivery: Date;
  deliveredAt?: Date;

  // Additional
  notes?: string;
  trackingNumber?: string;
}
```

---

## Project Structure

```
app/
├── page.tsx                    # Redirect to /dashboard
├── layout.tsx                  # Root layout
├── globals.css                 # Global styles
│
├── dashboard/
│   ├── page.tsx               # Dashboard overview (metrics, charts)
│   └── layout.tsx             # Dashboard layout with sidebar
│
├── orders/
│   ├── page.tsx               # Order list (table view)
│   ├── new/
│   │   └── page.tsx           # Create new order form
│   └── [id]/
│       ├── page.tsx           # Order details view
│       └── edit/
│           └── page.tsx       # Edit order form
│
components/
├── ui/                        # Reusable UI components
│   ├── button.tsx
│   ├── input.tsx
│   ├── select.tsx
│   ├── badge.tsx
│   ├── card.tsx
│   ├── table.tsx
│   ├── modal.tsx
│   └── dropdown.tsx
│
├── layout/                    # Layout components
│   ├── sidebar.tsx
│   ├── header.tsx
│   └── nav-link.tsx
│
├── orders/                    # Order-specific components
│   ├── order-table.tsx
│   ├── order-filters.tsx
│   ├── order-form.tsx
│   ├── order-status-badge.tsx
│   ├── order-priority-badge.tsx
│   └── order-timeline.tsx
│
├── dashboard/                 # Dashboard components
│   ├── stats-card.tsx
│   ├── recent-orders.tsx
│   └── status-chart.tsx
│
lib/
├── types.ts                   # TypeScript interfaces
├── mock-data.ts               # Mock order data
├── utils.ts                   # Utility functions
└── constants.ts               # Status colors, priorities, etc.
```

---

## Implementation Steps

### Phase 1: Foundation
- [ ] Install dependencies (lucide-react for icons)
- [ ] Create TypeScript types (`lib/types.ts`)
- [ ] Create mock data (`lib/mock-data.ts`)
- [ ] Create utility functions (`lib/utils.ts`)
- [ ] Create constants (`lib/constants.ts`)

### Phase 2: UI Components
- [ ] Create reusable UI components (button, input, card, badge, table)
- [ ] Create layout components (sidebar, header)

### Phase 3: Dashboard Layout
- [ ] Create dashboard layout with sidebar navigation
- [ ] Create dashboard overview page with stats

### Phase 4: Order Management
- [ ] Create order list page with table
- [ ] Create order filters and search
- [ ] Create order details page
- [ ] Create order form (new/edit)
- [ ] Add status update functionality

### Phase 5: Polish
- [ ] Add loading states
- [ ] Add responsive design
- [ ] Add dark mode support

---

## UI Design

### Color Scheme (Status Colors)
- **Pending**: Yellow/Amber
- **Processing**: Blue
- **Shipped**: Purple
- **In Transit**: Indigo
- **Delivered**: Green
- **Cancelled**: Red

### Priority Colors
- **Low**: Gray
- **Normal**: Blue
- **High**: Orange
- **Urgent**: Red

### Layout
- Sidebar navigation (collapsible on mobile)
- Clean, modern design with cards
- Data tables with sorting/filtering
- Responsive for all screen sizes

---

## Dependencies to Add
```bash
npm install lucide-react clsx
```

- **lucide-react**: Modern icon library
- **clsx**: Utility for conditional class names

---

## Pages Overview

### 1. Dashboard (`/dashboard`)
- Total orders count
- Orders by status (cards)
- Recent orders table
- Quick actions

### 2. Orders List (`/orders`)
- Searchable, filterable table
- Status filter tabs
- Bulk actions
- Pagination

### 3. Order Details (`/orders/[id]`)
- Full order information
- Status timeline
- Customer details
- Action buttons (edit, update status)

### 4. New Order (`/orders/new`)
- Multi-step form or single form
- Customer info
- Pickup/delivery addresses
- Items list
- Priority selection

---

## Approval Needed

Please confirm this plan and I'll start implementation. Let me know if you want to:
1. Add any features
2. Remove any features
3. Change the design approach
4. Use different libraries
