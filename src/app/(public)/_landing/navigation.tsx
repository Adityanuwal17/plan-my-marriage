'use client';
import { useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from '@/components/brand/logo';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/shared/styles/cn';

export function Notice({ children, className }: { children: string; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        className={cn('cursor-pointer hover:underline', className)}
        onClick={() => dialog.current?.showModal()}
      >
        {children}
      </button>
      <dialog
        ref={dialog}
        aria-label={children}
        className="fixed inset-0 m-auto w-[min(90vw,24rem)] rounded-lg bg-surface p-6 text-left text-foreground shadow-preview backdrop:bg-foreground/30"
      >
        <p className="text-title-md">{children}</p>
        <p className="my-4 text-body-md text-secondary-foreground">
          {children === 'Get started for free' ? 'Registration' : children} is not available in this
          preview yet.
        </p>
        <Button onClick={() => dialog.current?.close()}>Close</Button>
      </dialog>
    </>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header
      className="sticky top-0 z-30 border-b border-border bg-surface"
      onKeyDown={(e) => {
        if (
          open &&
          e.key === 'Escape' &&
          e.target instanceof Element &&
          !e.target.closest('dialog')
        ) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="mx-auto flex h-14 max-w-[77.5rem] items-center justify-between gap-2 px-4 md:h-16 md:px-8">
        <a href="#top" className="flex" onClick={() => setOpen(false)}>
          <Logo className="max-[359px]:gap-1 max-[359px]:text-xs" />
        </a>
        <div className="flex items-center gap-2 md:order-last">
          <Notice className={cn(buttonVariants({ variant: 'ghost' }), 'hidden md:inline-flex')}>
            Log in
          </Notice>
          <a
            className={cn(
              buttonVariants({ size: 'sm' }),
              'px-2 text-label-sm md:min-h-control md:px-4 md:text-label-md',
            )}
            href="#get-started"
            onClick={() => setOpen(false)}
          >
            Get started
          </a>
          <Button
            variant="outline"
            size="sm"
            className="size-9 border-border px-0 md:hidden"
            ref={toggle}
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>
        <nav
          id="navigation"
          aria-label="Primary"
          className={cn(
            'absolute inset-x-0 top-full flex-col bg-surface p-4 text-label-md text-secondary-foreground shadow-preview md:static md:flex md:flex-row md:gap-8 md:p-0 md:shadow-none',
            open ? 'flex' : 'hidden',
          )}
        >
          {[
            ['Features', '#features'],
            ['How it works', '#how-it-works'],
          ].map(([name, href]) => (
            <a
              key={href}
              href={href}
              className="rounded-sm p-3 hover:text-primary md:p-1"
              onClick={() => setOpen(false)}
            >
              {name}
            </a>
          ))}
          <Notice className="p-3 text-left md:hidden">Log in</Notice>
        </nav>
      </div>
    </header>
  );
}
