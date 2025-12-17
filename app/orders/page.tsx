'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/header';
import { OrderTable } from '@/components/orders/order-table';
import { OrderFilters } from '@/components/orders/order-filters';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { mockOrders, searchOrders, getOrdersByStatus } from '@/lib/mock-data';
import { Plus, Search } from 'lucide-react';

export default function OrdersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredOrders = useMemo(() => {
    let orders = statusFilter === 'all'
      ? mockOrders
      : getOrdersByStatus(statusFilter);

    if (searchQuery.trim()) {
      const searchResults = searchOrders(searchQuery);
      orders = orders.filter(order =>
        searchResults.some(result => result.id === order.id)
      );
    }

    return orders;
  }, [searchQuery, statusFilter]);

  return (
    <>
      <Header title="Orders" subtitle="Manage and track all orders" />

      <main className="p-4 lg:p-8">
        {/* Actions Bar */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <Input
              type="search"
              placeholder="Search orders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Link href="/orders/new">
            <Button>
              <Plus size={18} className="mr-2" />
              New Order
            </Button>
          </Link>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <OrderFilters
            activeFilter={statusFilter}
            onFilterChange={setStatusFilter}
          />
        </div>

        {/* Orders Table */}
        <OrderTable orders={filteredOrders} />

        {/* Results Count */}
        <div className="mt-4 text-sm text-zinc-500 dark:text-zinc-400">
          Showing {filteredOrders.length} of {mockOrders.length} orders
        </div>
      </main>
    </>
  );
}
