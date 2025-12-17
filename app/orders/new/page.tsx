import Link from 'next/link';
import { Header } from '@/components/layout/header';
import { OrderForm } from '@/components/orders/order-form';
import { ArrowLeft } from 'lucide-react';

export default function NewOrderPage() {
  return (
    <>
      <Header title="New Order" subtitle="Create a new shipping order" />

      <main className="p-4 lg:p-8">
        <Link
          href="/orders"
          className="mb-6 inline-flex items-center gap-2 text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
        >
          <ArrowLeft size={16} />
          Back to Orders
        </Link>

        <OrderForm mode="create" />
      </main>
    </>
  );
}
