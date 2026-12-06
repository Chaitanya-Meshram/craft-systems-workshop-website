import { CalendarDays, Clock, MapPin, MonitorPlay } from 'lucide-react'
import { event } from '@/lib/event'

const details = [
  { icon: CalendarDays, label: 'Date', value: event.date },
  { icon: Clock, label: 'Time', value: event.time },
  { icon: MapPin, label: 'In person', value: event.venue },
  { icon: MonitorPlay, label: 'Or join', value: event.online },
]

export function Hero() {
  return (
    <section id="top" aria-labelledby="event-title" className="border-b border-border">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:py-24 lg:grid-cols-12">
        <div className="flex flex-col gap-6 lg:col-span-7">
          <p className="font-heading text-sm font-medium uppercase tracking-widest text-primary">
            Hands-On Design Workshop
          </p>
          <h1
            id="event-title"
            className="font-heading text-5xl font-semibold leading-none tracking-tight text-balance md:text-7xl"
          >
            Craft Systems <span className="text-primary">at Scale</span>
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
            {event.audience}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#rsvp"
              className="rounded-md bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Reserve Your Seat
            </a>
            <a
              href="#schedule"
              className="rounded-md border border-border px-6 py-3 font-medium transition-colors hover:border-primary hover:text-primary"
            >
              View schedule
            </a>
          </div>
        </div>

        <dl className="grid grid-cols-2 gap-px self-end overflow-hidden rounded-lg border border-border bg-border lg:col-span-5">
          {details.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex flex-col gap-3 bg-background p-5">
              <Icon className="size-5 text-primary" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <dt className="text-xs uppercase tracking-wider text-muted-foreground">
                  {label}
                </dt>
                <dd className="font-heading font-medium leading-snug">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
