import { cn } from '@/lib/utils';
import { ORDER_PRIORITY_CONFIG } from '@/lib/constants';
import { OrderPriority } from '@/lib/types';

interface OrderPriorityBadgeProps {
  priority: OrderPriority;
  className?: string;
}

export function OrderPriorityBadge({ priority, className }: OrderPriorityBadgeProps) {
  const config = ORDER_PRIORITY_CONFIG[priority];

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        config.bgColor,
        config.color,
        className
      )}
    >
      {config.label}
    </span>
  );
}
