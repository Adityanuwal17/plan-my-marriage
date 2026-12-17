import type { ComponentProps } from 'react';
import { cn } from '@/shared/styles/cn';

export function Label({ className, ...props }: ComponentProps<'label'>) {
  return (
    <label {...props} className={cn('inline-block text-label-md text-foreground', className)} />
  );
}
