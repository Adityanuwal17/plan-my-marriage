import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';
import { cn } from '@/shared/styles/cn';
import { Spinner } from './spinner';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-control text-center transition-colors duration-(--duration-state) ease-state enabled:cursor-pointer disabled:cursor-not-allowed disabled:opacity-60',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-white hover:bg-primary-hover disabled:bg-primary',
        outline:
          'border border-control-border bg-surface text-foreground hover:bg-primary-tint disabled:bg-surface',
        ghost: 'text-foreground hover:bg-primary-tint disabled:bg-transparent',
      },
      size: {
        sm: 'min-h-control-sm px-3 py-2 text-label-md',
        md: 'min-h-control px-4 py-2 text-label-md',
        lg: 'min-h-control-lg px-6 py-3 text-label-lg',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

type ButtonProps = ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & { loading?: boolean };

export function Button({
  type = 'button',
  className,
  variant,
  size,
  loading = false,
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(buttonVariants({ variant, size }), className)}
    >
      {loading && <Spinner />}
      {children}
    </button>
  );
}
