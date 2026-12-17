import { LoaderCircle } from 'lucide-react';
import { cn } from '@/shared/styles/cn';

export function Spinner({ label, className }: { label?: string; className?: string }) {
  return (
    <span
      role={label ? 'status' : undefined}
      aria-hidden={label ? undefined : true}
      className={cn('inline-flex shrink-0', className)}
    >
      <LoaderCircle aria-hidden="true" className="size-4 motion-safe:animate-spin" />
      {label && <span className="sr-only">{label}</span>}
    </span>
  );
}
