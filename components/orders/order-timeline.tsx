import { OrderStatus } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Check, Clock, Package, Truck, Home, X } from 'lucide-react';

interface OrderTimelineProps {
  status: OrderStatus;
  createdAt: string;
  deliveredAt?: string;
}

const timelineSteps = [
  { status: 'pending', label: 'Order Placed', icon: Clock },
  { status: 'processing', label: 'Processing', icon: Package },
  { status: 'shipped', label: 'Shipped', icon: Package },
  { status: 'in_transit', label: 'In Transit', icon: Truck },
  { status: 'delivered', label: 'Delivered', icon: Home },
];

const statusOrder: Record<OrderStatus, number> = {
  pending: 0,
  processing: 1,
  shipped: 2,
  in_transit: 3,
  delivered: 4,
  cancelled: -1,
};

export function OrderTimeline({ status, createdAt, deliveredAt }: OrderTimelineProps) {
  const currentIndex = statusOrder[status];
  const isCancelled = status === 'cancelled';

  if (isCancelled) {
    return (
      <div className="flex items-center gap-3 rounded-lg bg-red-50 p-4 dark:bg-red-900/20">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/30">
          <X className="h-5 w-5 text-red-600 dark:text-red-400" />
        </div>
        <div>
          <p className="font-medium text-red-700 dark:text-red-400">Order Cancelled</p>
          <p className="text-sm text-red-600 dark:text-red-400/80">
            This order has been cancelled
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {timelineSteps.map((step, index) => {
        const Icon = step.icon;
        const isCompleted = index < currentIndex;
        const isCurrent = index === currentIndex;
        const isPending = index > currentIndex;

        return (
          <div key={step.status} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-full',
                  isCompleted && 'bg-green-100 dark:bg-green-900/30',
                  isCurrent && 'bg-blue-100 dark:bg-blue-900/30',
                  isPending && 'bg-zinc-100 dark:bg-zinc-800'
                )}
              >
                {isCompleted ? (
                  <Check className="h-5 w-5 text-green-600 dark:text-green-400" />
                ) : (
                  <Icon
                    className={cn(
                      'h-5 w-5',
                      isCurrent && 'text-blue-600 dark:text-blue-400',
                      isPending && 'text-zinc-400 dark:text-zinc-500'
                    )}
                  />
                )}
              </div>
              {index < timelineSteps.length - 1 && (
                <div
                  className={cn(
                    'h-8 w-0.5',
                    isCompleted
                      ? 'bg-green-300 dark:bg-green-700'
                      : 'bg-zinc-200 dark:bg-zinc-700'
                  )}
                />
              )}
            </div>
            <div className="pb-8">
              <p
                className={cn(
                  'font-medium',
                  isCompleted && 'text-green-700 dark:text-green-400',
                  isCurrent && 'text-blue-700 dark:text-blue-400',
                  isPending && 'text-zinc-400 dark:text-zinc-500'
                )}
              >
                {step.label}
              </p>
              {isCurrent && (
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  Current status
                </p>
              )}
              {isCompleted && index === 0 && (
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  {new Date(createdAt).toLocaleDateString()}
                </p>
              )}
              {step.status === 'delivered' && deliveredAt && (
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  {new Date(deliveredAt).toLocaleDateString()}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
