import type { ComponentProps } from 'react';
import { cn } from '@/shared/styles/cn';

export function Input({ className, type = 'text', ...props }: ComponentProps<'input'>) {
  return (
    <input
      {...props}
      type={type}
      className={cn(
        'min-h-control-lg w-full min-w-0 rounded-control border border-control-border bg-surface px-4 py-2 text-body-md text-foreground placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:bg-surface-subtle focus:border-focus aria-invalid:border-error aria-invalid:focus:border-error disabled:opacity-60',
        className,
      )}
    />
  );
}
