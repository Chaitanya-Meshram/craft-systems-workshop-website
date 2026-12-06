import { Hero } from '@/components/hero'
import { RsvpSection } from '@/components/rsvp-section'
import { Schedule } from '@/components/schedule'
import { SiteHeader } from '@/components/site-header'
import { Speakers } from '@/components/speakers'
import { event } from '@/lib/event'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Schedule />
        <Speakers />
        <RsvpSection />
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-muted-foreground md:flex-row md:justify-between">
          <p>
            {event.title}: {event.subtitle}
          </p>
          <p>
            {event.date} • {event.time} • {event.venue} (or {event.online})
          </p>
        </div>
      </footer>
    </>
  )
}
