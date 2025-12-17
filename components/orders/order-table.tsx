'use client';

import Link from 'next/link';
import { Order } from '@/lib/types';
import { OrderStatusBadge } from './order-status-badge';
import { OrderPriorityBadge } from './order-priority-badge';
import { formatDate, formatCurrency } from '@/lib/utils';
import { Eye, Edit } from 'lucide-react';

interface OrderTableProps {
  orders: Order[];
}

export function OrderTable({ orders }: OrderTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
      <table className="w-full">
        <thead>
          <tr className="border-b border-zinc-200 dark:border-zinc-800">
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Order
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Customer
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Destination
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Status
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Priority
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Amount
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Est. Delivery
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
          {orders.length === 0 ? (
            <tr>
              <td colSpan={8} className="px-6 py-12 text-center text-zinc-500 dark:text-zinc-400">
                No orders found
              </td>
            </tr>
          ) : (
            orders.map((order) => (
              <tr
                key={order.id}
                className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
              >
                <td className="whitespace-nowrap px-6 py-4">
                  <Link
                    href={`/orders/${order.id}`}
                    className="font-medium text-zinc-900 hover:text-zinc-600 dark:text-zinc-100 dark:hover:text-zinc-300"
                  >
                    {order.orderNumber}
                  </Link>
                  {order.trackingNumber && (
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {order.trackingNumber}
                    </p>
                  )}
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {order.customerName}
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {order.customerEmail}
                  </p>
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  <p className="text-sm text-zinc-900 dark:text-zinc-100">
                    {order.deliveryAddress.city}, {order.deliveryAddress.state}
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {order.deliveryAddress.country}
                  </p>
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  <OrderStatusBadge status={order.status} />
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  <OrderPriorityBadge priority={order.priority} />
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-sm text-zinc-900 dark:text-zinc-100">
                  {formatCurrency(order.totalPrice + order.shippingCost)}
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-sm text-zinc-600 dark:text-zinc-400">
                  {formatDate(order.estimatedDelivery)}
                </td>
                <td className="whitespace-nowrap px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/orders/${order.id}`}
                      className="rounded p-1 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
                      title="View"
                    >
                      <Eye size={18} />
                    </Link>
                    <Link
                      href={`/orders/${order.id}/edit`}
                      className="rounded p-1 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
                      title="Edit"
                    >
                      <Edit size={18} />
                    </Link>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
