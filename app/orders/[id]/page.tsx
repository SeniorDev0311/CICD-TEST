import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { OrderStatusBadge } from '@/components/orders/order-status-badge';
import { OrderPriorityBadge } from '@/components/orders/order-priority-badge';
import { OrderTimeline } from '@/components/orders/order-timeline';
import { getOrderById } from '@/lib/mock-data';
import { formatCurrency, formatDateTime } from '@/lib/utils';
import { ArrowLeft, Edit, MapPin, Package, User, Phone, Mail, FileText } from 'lucide-react';

interface OrderDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function OrderDetailPage({ params }: OrderDetailPageProps) {
  const { id } = await params;
  const order = getOrderById(id);

  if (!order) {
    notFound();
  }

  return (
    <>
      <Header
        title={`Order ${order.orderNumber}`}
        subtitle={`Created ${formatDateTime(order.createdAt)}`}
      />

      <main className="p-4 lg:p-8">
        {/* Back & Actions */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/orders"
            className="inline-flex items-center gap-2 text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            <ArrowLeft size={16} />
            Back to Orders
          </Link>
          <Link href={`/orders/${order.id}/edit`}>
            <Button variant="outline">
              <Edit size={16} className="mr-2" />
              Edit Order
            </Button>
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Content */}
          <div className="space-y-6 lg:col-span-2">
            {/* Order Summary */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Order Summary</CardTitle>
                  <div className="flex items-center gap-2">
                    <OrderStatusBadge status={order.status} />
                    <OrderPriorityBadge priority={order.priority} />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      Tracking Number
                    </p>
                    <p className="font-medium text-zinc-900 dark:text-zinc-100">
                      {order.trackingNumber || 'Not assigned'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      Estimated Delivery
                    </p>
                    <p className="font-medium text-zinc-900 dark:text-zinc-100">
                      {formatDateTime(order.estimatedDelivery)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      Total Weight
                    </p>
                    <p className="font-medium text-zinc-900 dark:text-zinc-100">
                      {order.totalWeight} lbs
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      Items Count
                    </p>
                    <p className="font-medium text-zinc-900 dark:text-zinc-100">
                      {order.items.length} item(s)
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Items */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package size={20} />
                  Order Items
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {order.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between rounded-lg border border-zinc-200 p-4 dark:border-zinc-700"
                    >
                      <div>
                        <p className="font-medium text-zinc-900 dark:text-zinc-100">
                          {item.name}
                        </p>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400">
                          Qty: {item.quantity} | Weight: {item.weight} lbs
                        </p>
                      </div>
                      <p className="font-medium text-zinc-900 dark:text-zinc-100">
                        {formatCurrency(item.price * item.quantity)}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="mt-6 space-y-2 border-t border-zinc-200 pt-4 dark:border-zinc-700">
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-500 dark:text-zinc-400">Subtotal</span>
                    <span className="text-zinc-900 dark:text-zinc-100">
                      {formatCurrency(order.totalPrice)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-500 dark:text-zinc-400">Shipping</span>
                    <span className="text-zinc-900 dark:text-zinc-100">
                      {formatCurrency(order.shippingCost)}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-semibold">
                    <span className="text-zinc-900 dark:text-zinc-100">Total</span>
                    <span className="text-zinc-900 dark:text-zinc-100">
                      {formatCurrency(order.totalPrice + order.shippingCost)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Addresses */}
            <div className="grid gap-6 sm:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <MapPin size={18} />
                    Pickup Address
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-zinc-900 dark:text-zinc-100">
                    {order.pickupAddress.street}
                  </p>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    {order.pickupAddress.city}, {order.pickupAddress.state}{' '}
                    {order.pickupAddress.postalCode}
                  </p>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    {order.pickupAddress.country}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <MapPin size={18} />
                    Delivery Address
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-zinc-900 dark:text-zinc-100">
                    {order.deliveryAddress.street}
                  </p>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    {order.deliveryAddress.city}, {order.deliveryAddress.state}{' '}
                    {order.deliveryAddress.postalCode}
                  </p>
                  <p className="text-zinc-600 dark:text-zinc-400">
                    {order.deliveryAddress.country}
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Notes */}
            {order.notes && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <FileText size={18} />
                    Notes
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-zinc-600 dark:text-zinc-400">{order.notes}</p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Customer Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <User size={18} />
                  Customer Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-medium text-zinc-900 dark:text-zinc-100">
                    {order.customerName}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                  <Mail size={16} />
                  {order.customerEmail}
                </div>
                <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                  <Phone size={16} />
                  {order.customerPhone}
                </div>
              </CardContent>
            </Card>

            {/* Order Timeline */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Order Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <OrderTimeline
                  status={order.status}
                  createdAt={order.createdAt}
                  deliveredAt={order.deliveredAt}
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </>
  );
}
