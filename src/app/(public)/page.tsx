import { CircleCheckBig, UsersRound, Workflow } from 'lucide-react';
import { Logo } from '@/components/brand/logo';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/shared/styles/cn';
import { Header, Notice } from './_landing/navigation';
import { Workspace } from './_landing/workspace';
import { Features } from './_landing/features';

export const metadata = {
  description:
    'Plan your wedding events, guests, expenses and tasks together with your family in one free, shared workspace.',
};

const benefits = [
  [
    Workflow,
    'Everything in one place',
    'Keep your events, guests, expenses and tasks beautifully organised.',
  ],
  [UsersRound, 'Better together', 'Bring your family into one shared wedding planning workspace.'],
  [CircleCheckBig, 'Less to worry about', "Know what's done, what's pending and what comes next."],
] as const;
const steps = [
  ['Create your wedding', 'Set up your wedding workspace in minutes.'],
  ['Invite your family', 'Bring everyone together in one shared space.'],
  ['Start planning', 'Manage every detail, from preparation to celebration.'],
];
const container = 'mx-auto max-w-[77.5rem] px-4 md:px-8';
const section = 'scroll-mt-[65px] border-t border-border py-section';
const cta = cn(buttonVariants({ size: 'lg' }), 'w-full sm:w-auto');

export default function HomePage() {
  return (
    <div id="top" className="bg-surface antialiased selection:bg-primary-tint">
      <Header />
      <main>
        <section className={cn(container, 'overflow-hidden pt-12 pb-16 md:py-section')}>
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center md:gap-6">
            <h1 className="text-display text-balance">One wedding. One plan.</h1>
            <p className="max-w-[580px] text-body-md text-pretty text-secondary-foreground md:text-body-lg">
              Bring your events, guests, expenses and family together in one beautifully organised
              workspace.
            </p>
            <div className="flex w-full flex-col justify-center gap-2 sm:flex-row md:gap-3">
              <a href="#get-started" className={cta}>
                Get started for free
              </a>
              <a
                href="#features"
                className={cn(buttonVariants({ size: 'lg', variant: 'outline' }), 'border-border')}
              >
                Explore features
              </a>
            </div>
            <p className="text-label-sm text-secondary-foreground">
              Free to use. Built for couples and their families.
            </p>
          </div>
          <Workspace />
        </section>
        <section className={section}>
          <div className={container}>
            <h2 className="text-headline-lg text-balance">Everything comes together.</h2>
            <div className="mt-8 grid gap-6 md:mt-12 md:grid-cols-3 md:gap-12">
              {benefits.map(([Icon, title, copy]) => (
                <div key={title}>
                  <div className="mb-2 grid size-9 md:mb-3 md:size-10 place-items-center rounded-control border border-border bg-background text-primary">
                    <Icon size={20} aria-hidden />
                  </div>
                  <h3 className="text-title-md">{title}</h3>
                  <p className="mt-1 text-body-sm md:mt-2 md:text-body-md text-secondary-foreground">
                    {copy}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="features" className={cn(section, 'bg-background')}>
          <div className={container}>
            <h2 className="text-headline-lg text-balance">Every detail, taken care of.</h2>
            <p className="mt-2 text-body-md text-secondary-foreground">
              From the first plan to the final celebration.
            </p>
            <Features />
          </div>
        </section>
        <section id="how-it-works" className={section}>
          <div className={container}>
            <h2 className="text-headline-lg text-balance">Start planning in three simple steps.</h2>
            <ol className="relative mt-8 grid gap-6 before:absolute before:inset-y-4 before:left-4 before:border-l before:border-border md:mt-12 md:grid-cols-3 md:gap-12 md:before:inset-x-0 md:before:right-1/3 md:before:border-t md:before:border-l-0">
              {steps.map(([title, copy], i) => (
                <li key={title} className="relative flex items-start gap-4 md:flex-col">
                  <span className="grid size-8 shrink-0 place-items-center rounded-control bg-primary-tint font-mono text-label-sm text-primary ring-8 ring-white">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="text-title-md">{title}</h3>
                    <p className="mt-1 text-body-sm md:text-body-md text-secondary-foreground">
                      {copy}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section id="get-started" className={cn(section, 'bg-primary-tint/50 text-center')}>
          <div className={container}>
            <h2 className="text-headline-md">Your big day starts here.</h2>
            <p className="mt-2 mb-4 md:mb-6 text-body-md text-secondary-foreground">
              Bring your plans, people and celebrations together.
            </p>
            <Notice className={cta}>Get started for free</Notice>
            <p className="mt-4 md:mt-6 text-label-sm text-secondary-foreground">
              One shared workspace. Every wedding detail.
            </p>
          </div>
        </section>
      </main>
      <footer className="border-t border-border">
        <div
          className={cn(
            container,
            'flex flex-col items-start justify-between gap-4 py-6 text-label-sm text-secondary-foreground md:py-8 lg:flex-row lg:items-center',
          )}
        >
          <div className="flex flex-col gap-1 lg:flex-row lg:items-center lg:gap-3">
            <a className="flex" href="#top">
              <Logo />
            </a>
            <span>
              <span className="hidden lg:inline">· </span>One wedding. One plan.
            </span>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-2 md:gap-6">
            {['Privacy Policy', 'Terms of Use', 'Contact & Feedback'].map((label) => (
              <Notice key={label}>{label}</Notice>
            ))}
          </div>
          <span>© 2026 Plan My Marriage</span>
        </div>
      </footer>
    </div>
  );
}
