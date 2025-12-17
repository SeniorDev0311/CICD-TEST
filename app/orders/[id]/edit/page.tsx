import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header } from '@/components/layout/header';
import { OrderForm } from '@/components/orders/order-form';
import { getOrderById } from '@/lib/mock-data';
import { ArrowLeft } from 'lucide-react';

interface EditOrderPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditOrderPage({ params }: EditOrderPageProps) {
  const { id } = await params;
  const order = getOrderById(id);

  if (!order) {
    notFound();
  }

  return (
    <>
      <Header
        title={`Edit Order ${order.orderNumber}`}
        subtitle="Update order details"
      />

      <main className="p-4 lg:p-8">
        <Link
          href={`/orders/${order.id}`}
          className="mb-6 inline-flex items-center gap-2 text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          <ArrowLeft size={16} />
          Back to Order
        </Link>

        <OrderForm order={order} mode="edit" />
      </main>
    </>
  );
}
