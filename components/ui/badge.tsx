import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info';
}

export function Badge({ children, className, variant = 'default' }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        {
          'bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-100':
            variant === 'default',
          'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400':
            variant === 'success',
          'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400':
            variant === 'warning',
          'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400':
            variant === 'error',
          'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400':
            variant === 'info',
        },
        className
      )}
    >
      {children}
    </span>
  );
}
