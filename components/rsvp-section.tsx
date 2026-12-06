import { RsvpForm } from '@/components/rsvp-form'
import { event } from '@/lib/event'

export function RsvpSection() {
  return (
    <section id="rsvp" aria-labelledby="rsvp-title" className="scroll-mt-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:py-24 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-5">
          <h2
            id="rsvp-title"
            className="font-heading text-3xl font-semibold tracking-tight text-balance md:text-4xl"
          >
            Reserve your seat
          </h2>
          <p className="leading-relaxed text-muted-foreground text-pretty">
            Join us at {event.venue} or {event.online.toLowerCase()} on {event.date},{' '}
            {event.time}.
          </p>
        </div>
        <div className="lg:col-span-7">
          <RsvpForm />
        </div>
      </div>
    </section>
  )
}
