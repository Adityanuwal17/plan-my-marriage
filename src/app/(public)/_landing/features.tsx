import { Camera, Utensils, Tent, SquareCheck, Square, Play, QrCode } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/shared/styles/cn';

const row = 'flex items-center justify-between gap-2';
const item = cn(row, 'rounded-sm border border-border bg-white px-2 py-1');
function Schedule() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-1">
        <div className="hidden text-secondary-foreground sm:block">Event schedule</div>
        {['Haldi', 'Mehendi', 'Sangeet', 'Wedding Ceremony'].map((name, i) => (
          <div
            key={name}
            className={cn(
              item,
              i === 0 && 'hidden sm:flex',
              i === 1 && 'border-primary text-primary',
            )}
          >
            {name}
            <span>
              {[18, 18, 19, 20][i]} Feb
              <span className="hidden xl:inline">
                , {['10:00 AM', '4:00 PM', '7:30 PM', '11:00 AM'][i]}
              </span>
            </span>
          </div>
        ))}
      </div>
      <div className="hidden space-y-2 rounded-sm border border-border bg-white p-2 sm:block">
        <div className={row}>
          Mehendi tasks <span className="text-primary">2/3</span>
        </div>
        {['Book mehendi artists', 'Arrange courtyard canopy', 'Confirm return gift hampers'].map(
          (name, i) => (
            <div key={name} className="flex items-center gap-1">
              {i === 2 ? <Square size={14} /> : <SquareCheck size={14} className="text-success" />}
              <span className={i < 2 ? 'text-secondary-foreground line-through' : undefined}>
                {name}
              </span>
            </div>
          ),
        )}
      </div>
    </div>
  );
}

function Expenses() {
  return (
    <>
      <div className={row}>
        <span className="text-secondary-foreground">
          <span className="hidden sm:inline">Recorded total</span>
          <span className="sm:hidden">Total</span>
        </span>
        <strong className="text-title-md">₹4,85,000</strong>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-border">
        <div className="h-full w-4/5 bg-accent">
          <div className="h-full w-3/5 bg-primary" />
        </div>
      </div>
      <div className="mt-4 hidden space-y-1 sm:block">
        {[
          ['Courtyard venue', '₹2,40,000'],
          ['Catering deposit', '₹1,45,000'],
          ['Decor & lighting', '₹1,00,000'],
        ].map(([name, price]) => (
          <div className={item} key={name}>
            {name}
            <span>{price}</span>
          </div>
        ))}
      </div>
    </>
  );
}
function Guests() {
  return (
    <>
      <div className={row}>
        <span>
          240 of 300 <span className="hidden sm:inline">guests </span>confirmed
        </span>
        <span className="text-primary">80%</span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-border">
        <div className="h-full w-4/5 bg-primary" />
      </div>
      <div className="mt-4 hidden space-y-1 sm:block">
        {["Bride's Family", "Groom's Family", 'Friends & Colleagues'].map((name, i) => (
          <div key={name} className={item}>
            {name}
            <Badge tone={i === 2 ? 'info' : 'success'}>
              {['118 confirmed', '94 confirmed', '28 pending'][i]}
            </Badge>
          </div>
        ))}
      </div>
    </>
  );
}
const vendors = [
  [Camera, 'Aarav Lens Studio', 'Photography & Film', 'Booked', 'success'],
  [Utensils, 'Saffron Table Catering', 'Catering & Hospitality', 'Shortlisted', 'info'],
  [Tent, 'Atelier Mandap', 'Decor & Staging', 'In discussion', 'warning'],
] as const;
function Vendors() {
  return (
    <div className="space-y-1">
      <div className="mb-2 hidden justify-between text-secondary-foreground sm:flex">
        Saved vendors<span>Udaipur &amp; Jaipur</span>
      </div>
      {vendors.map(([Icon, name, category, status, tone], i) => (
        <div key={name} className={cn(item, i === 2 && 'hidden sm:flex')}>
          <Icon className="hidden sm:block" size={18} />
          <div className="flex-1">
            {name}
            <div className="hidden text-secondary-foreground sm:block">{category}</div>
          </div>
          <Badge tone={tone}>{status}</Badge>
        </div>
      ))}
    </div>
  );
}
function Invitation() {
  return (
    <div className="mx-auto max-w-[300px] space-y-2 rounded-lg border border-border bg-white p-2 sm:p-4">
      <div className={row}>
        ananya-arjun.in<span className="text-secondary-foreground">No login required</span>
      </div>
      <div className="hidden py-2 text-center sm:block">
        <div className="text-title-md">Ananya &amp; Arjun</div>18 – 21 Feb · Udaipur
      </div>
      <div className="hidden rounded-sm bg-background p-2 sm:block">
        <div className={row}>
          Wedding Ceremony<span>20 Feb</span>
        </div>
        City Courtyard, Udaipur
      </div>
      <div className="rounded-control bg-primary py-2 text-center text-white">Confirm RSVP</div>
    </div>
  );
}
function Gallery() {
  return (
    <>
      <div className="flex items-center gap-2 sm:hidden">
        <QrCode className="text-primary" size={16} /> QR photo upload{' '}
        <span className="ml-auto">● YouTube Live</span>
      </div>
      <div className="hidden grid-cols-2 gap-3 sm:grid">
        <div className="rounded-control border border-border bg-white p-2">
          <div className={row}>
            Shared gallery<span className="text-primary">QR upload</span>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-1">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="grid aspect-square place-items-center rounded-sm border border-border bg-primary-tint odd:bg-background"
              >
                {i === 3 && <QrCode className="text-primary" />}
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col rounded-control border border-border bg-white p-2">
          <div className={row}>
            ● Livestream<span>YouTube</span>
          </div>
          <div className="mt-2 flex flex-1 flex-col items-center justify-center gap-2 rounded-sm bg-background text-center">
            <Play size={22} className="text-primary" />
            Wedding Ceremony
          </div>
        </div>
      </div>
    </>
  );
}
const cards = [
  [
    'Plan every moment.',
    'Organise wedding events and coordinate responsibilities with your family.',
    Schedule,
    'lg:col-span-7',
  ],
  [
    'Track every expense.',
    'Keep wedding spending transparent and organised.',
    Expenses,
    'lg:col-span-5',
  ],
  [
    'Invite with ease.',
    'Manage guest lists, digital invitations and event-wise RSVPs.',
    Guests,
    'lg:col-span-5',
  ],
  [
    'Find the right vendors.',
    'Discover nearby wedding services and manage your preferred vendors.',
    Vendors,
    'lg:col-span-7',
  ],
  [
    'Give guests their own space.',
    'Share wedding schedules, venue details and invitations through a personalised guest website.',
    Invitation,
    'lg:col-span-6',
  ],
  [
    'Celebrate and remember.',
    'Collect photographs, share memories and bring distant guests closer with livestreams.',
    Gallery,
    'lg:col-span-6',
  ],
] as const;

export function Features() {
  return (
    <div className="mt-8 grid gap-4 md:mt-12 md:gap-6 lg:grid-cols-12">
      {cards.map(([title, copy, Preview, span]) => (
        <article
          key={title}
          className={cn(
            'flex min-w-0 flex-col justify-between gap-4 rounded-lg border border-border bg-white p-4 md:gap-6 md:p-6',
            span,
          )}
        >
          <div>
            <h3 className="text-title-lg">{title}</h3>
            <p className="mt-1 text-body-sm text-secondary-foreground md:text-body-md">{copy}</p>
          </div>
          <div
            aria-hidden
            className="rounded-md border border-border bg-background p-2 text-label-sm sm:p-4"
          >
            <Preview />
          </div>
        </article>
      ))}
    </div>
  );
}
