import { cn } from '@/shared/styles/cn';

export function Logo({ markOnly = false, className }: { markOnly?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 text-title-sm tracking-tight text-foreground',
        className,
      )}
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="2"
          y="2"
          width="16"
          height="16"
          rx="4"
          className="stroke-primary"
          strokeWidth="2"
        />
        <rect
          x="10"
          y="10"
          width="16"
          height="16"
          rx="4"
          className="fill-primary-tint stroke-foreground"
          strokeWidth="2"
        />
        <rect x="12" y="12" width="4" height="4" rx="1" className="fill-primary" />
      </svg>
      <span className={markOnly ? 'sr-only' : undefined}>Plan My Marriage</span>
    </span>
  );
}
