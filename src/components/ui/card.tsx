import type { ComponentProps } from 'react';
import { cn } from '@/shared/styles/cn';

export function Card({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      {...props}
      className={cn(
        'min-w-0 rounded-lg border border-border bg-surface p-4 text-foreground sm:p-6',
        className,
      )}
    />
  );
}
