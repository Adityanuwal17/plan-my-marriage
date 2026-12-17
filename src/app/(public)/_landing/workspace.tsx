import {
  Calendar,
  CheckSquare,
  LayoutDashboard,
  ReceiptText,
  Users,
  Store,
  Mail,
  Images,
  Share2,
  Circle,
  CircleCheck,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/shared/styles/cn';
import { formatCurrency } from '@/shared/formatting/locale';

const sections = [
  [LayoutDashboard, 'Overview'],
  [Calendar, 'Events'],
  [CheckSquare, 'Tasks'],
  [ReceiptText, 'Expenses'],
  [Users, 'Guests'],
  [Store, 'Vendors'],
  [Mail, 'Invitations'],
  [Images, 'Gallery'],
] as const;
const tasks = [
  ['Confirm Mehendi courtyard seating', 'Priya · Mehendi', 'Pending', 'warning'],
  ['Share digital invites with outstation guests', 'Ananya · Guests', 'In progress', 'info'],
  ['Finalise Sangeet sound & stage layout', 'Kabir · Sangeet', 'Done', 'success'],
  ['Test YouTube livestream link for ceremony', 'Arjun · Wedding Ceremony', 'Pending', 'warning'],
] as const;
const panel = 'rounded-md border border-border p-2 lg:p-4';
const row = 'flex items-center justify-between gap-2';
const avatar = 'grid size-7 place-items-center rounded-sm bg-primary text-white';
const countdown = (
  <span className="rounded-sm bg-primary-tint px-2 py-1 text-label-sm">24 days to go</span>
);

function Sidebar() {
  return (
    <div className="hidden w-48 flex-col gap-1 border-r border-border bg-background p-4 text-secondary-foreground lg:flex xl:w-56">
      <div className="mb-4 flex items-center gap-2 p-2">
        <span className={avatar}>A</span>
        <div>
          <strong className="text-foreground">Ananya &amp; Arjun</strong>
          <div className="text-label-sm">Shared workspace</div>
        </div>
      </div>
      {sections.map(([Icon, name], i) => (
        <div
          key={name}
          className={cn(
            'flex items-center gap-2 rounded-control p-2',
            !i && 'border border-border bg-white text-primary',
          )}
        >
          <Icon size={17} />
          {name}
          {i === 1 && <span className="ml-auto">8</span>}
        </div>
      ))}
      <div className="mt-auto flex items-center pt-8 text-label-sm">
        {['A', 'P', '+4'].map((x) => (
          <span
            key={x}
            className="-mr-1 grid size-6 place-items-center rounded-full bg-primary-tint ring-2 ring-white"
          >
            {x}
          </span>
        ))}
        <span className="ml-3">6 family members</span>
      </div>
    </div>
  );
}
const total = formatCurrency(48500000);
export function Workspace() {
  return (
    <div
      role="img"
      aria-label="Example wedding workspace with upcoming events, guest counts, task progress and expenses"
      className="relative mx-auto mt-8 max-w-xl md:mt-16 lg:max-w-none"
    >
      <div className="absolute -inset-3 -top-5 bg-[radial-gradient(ellipse_at_top,#b8c9f480,transparent_70%)]" />
      <div
        aria-hidden
        className="relative overflow-hidden rounded-lg border border-border bg-white text-label-sm shadow-preview lg:text-label-md"
      >
        <div className="relative hidden h-10 items-center justify-center border-b border-border bg-surface-subtle lg:flex">
          <span className="absolute left-4 flex gap-1">
            {[1, 2, 3].map((x) => (
              <span key={x} className="size-2.5 rounded-full bg-border-strong" />
            ))}
          </span>
          <span className="rounded-sm border border-border bg-white px-10 py-1 font-mono text-xs text-secondary-foreground">
            app.planmymarriage.com/ananya-arjun
          </span>
        </div>
        <div className="flex">
          <Sidebar />
          <div className="min-w-0 flex-1 lg:p-6 xl:p-8">
            <div
              className={cn(
                row,
                'border-b border-border bg-surface-subtle px-4 py-4 lg:mb-6 lg:border-0 lg:bg-white lg:p-0',
              )}
            >
              <div className="flex items-center gap-2">
                <span className={cn(avatar, 'lg:hidden')}>A</span>
                <div>
                  <div className="flex items-center gap-3 font-semibold lg:text-title-lg">
                    Ananya &amp; Arjun<span className="hidden lg:flex">{countdown}</span>
                  </div>
                  <div className="text-secondary-foreground">
                    18 – 21 February<span className="hidden lg:inline"> · Udaipur</span>
                  </div>
                </div>
              </div>
              <div className="lg:hidden">{countdown}</div>
              <span className="hidden items-center gap-1 rounded-sm border border-border bg-background px-2 py-1 lg:flex">
                <Share2 size={14} className="text-primary" />
                Invite family
              </span>
            </div>
            <div className="space-y-4 p-4 lg:space-y-6 lg:p-0">
              <div className="grid grid-cols-2 gap-2 lg:grid-cols-4 lg:gap-4">
                {[
                  ['Wedding events', '8'],
                  ['Invited guests', '350'],
                  ['Tasks completed', '76%'],
                  ['Total expenses', total],
                ].map(([label, value], i) => (
                  <div
                    key={label}
                    className="rounded-md border border-border bg-background p-2 lg:p-4"
                  >
                    <div className="text-label-sm text-secondary-foreground">
                      {i === 2 ? (
                        <>
                          <span className="lg:hidden">Tasks done</span>
                          <span className="hidden lg:inline">{label}</span>
                        </>
                      ) : (
                        label
                      )}
                    </div>
                    <div
                      className={cn('text-title-md xl:text-title-lg', i === 2 && 'text-primary')}
                    >
                      {value}
                    </div>
                  </div>
                ))}
              </div>
              <div className="grid gap-4 lg:grid-cols-[2fr_3fr]">
                <div className="space-y-4">
                  <div className={panel}>
                    <div className={cn(row, 'mb-2')}>
                      <strong className="text-title-sm">Upcoming events</strong>
                      <span className="hidden text-primary lg:block">View all</span>
                    </div>
                    {['Mehendi', 'Sangeet', 'Wedding Ceremony', 'Reception'].map((name, i) => (
                      <div
                        key={name}
                        className={cn(row, 'border-b border-border py-1.5 lg:py-2 last:border-0')}
                      >
                        <span className="flex items-center gap-2">
                          <span className="hidden size-2 rounded-full bg-accent lg:block" />
                          {name}
                        </span>
                        <span className="text-secondary-foreground">{18 + i} February</span>
                      </div>
                    ))}
                  </div>
                  <div className={cn(panel, 'hidden lg:block')}>
                    <div className={row}>
                      <strong>Expense breakdown</strong>
                      {total}
                    </div>
                    <div className="my-3 h-2 overflow-hidden rounded-full bg-border">
                      <div className="h-full w-3/4 bg-accent">
                        <div className="h-full w-1/2 bg-primary" />
                      </div>
                    </div>
                    <div className={cn(row, 'text-label-sm text-secondary-foreground')}>
                      {['Venue', 'Catering', 'Decor & Photo'].map((name) => (
                        <span key={name}>• {name}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className={panel}>
                  <div className={row}>
                    <strong className="text-title-sm">Task progress</strong>
                    <span className="text-primary lg:text-secondary-foreground">
                      <span className="lg:hidden">38 / 50</span>
                      <span className="hidden lg:inline">38 of 50 completed</span>
                    </span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-border">
                    <div className="h-full w-[76%] bg-primary" />
                  </div>
                  <div className="mt-4 hidden text-label-sm text-secondary-foreground lg:block">
                    Upcoming tasks
                  </div>
                  {tasks.map(([title, owner, status, tone]) => (
                    <div
                      key={title}
                      className="hidden items-center gap-2 border-b border-border py-3 last:border-0 lg:flex"
                    >
                      {tone === 'success' ? (
                        <CircleCheck size={16} className="text-success" />
                      ) : (
                        <Circle size={16} className="shrink-0 text-primary" />
                      )}
                      <div className="flex-1">
                        <span className={tone === 'success' ? 'line-through' : undefined}>
                          {title}
                        </span>
                        <div className="text-label-sm text-secondary-foreground">
                          Assigned to {owner}
                        </div>
                      </div>
                      <Badge tone={tone}>{status}</Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
