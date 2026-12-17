import type { ComponentProps } from 'react';
import { cn } from '@/shared/styles/cn';
import { statusTones } from './status-tones';

export function Badge({
  tone = 'info',
  className,
  ...props
}: ComponentProps<'span'> & { tone?: keyof typeof statusTones }) {
  return (
    <span
      {...props}
      className={cn(
        'inline-flex items-center gap-1 rounded-sm px-2 py-1 text-label-sm',
        statusTones[tone],
        className,
      )}
    />
  );
}
