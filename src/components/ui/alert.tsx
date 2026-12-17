import { CircleAlert, CircleCheck, Info, TriangleAlert } from 'lucide-react';
import type { ComponentProps } from 'react';
import { cn } from '@/shared/styles/cn';
import { statusTones } from './status-tones';

const icons = { info: Info, success: CircleCheck, warning: TriangleAlert, error: CircleAlert };

export function Alert({
  tone = 'info',
  className,
  children,
  ...props
}: ComponentProps<'div'> & { tone?: keyof typeof statusTones }) {
  const Icon = icons[tone];
  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      {...props}
      className={cn(
        'flex items-start gap-2 rounded-control px-4 py-3 text-body-sm',
        statusTones[tone],
        className,
      )}
    >
      <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <div className="min-w-0">{children}</div>
    </div>
  );
}
