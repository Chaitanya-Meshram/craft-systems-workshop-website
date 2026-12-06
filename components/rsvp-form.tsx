'use client'

import { useActionState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { submitRsvp, type RsvpState } from '@/app/actions'
import { event } from '@/lib/event'

const initialState: RsvpState = { status: 'idle' }

const inputClass =
  'w-full rounded-md border border-input bg-background px-3 py-2.5 text-base leading-relaxed transition-colors placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring/30 aria-[invalid=true]:border-destructive'

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="text-sm text-destructive">
      {message}
    </p>
  )
}

export function RsvpForm() {
  const [state, formAction, pending] = useActionState(submitRsvp, initialState)

  if (state.status === 'success') {
    return (
      <div
        role="status"
        className="flex flex-col items-start gap-4 rounded-lg border border-border bg-card p-8"
      >
        <CheckCircle2 className="size-8 text-primary" aria-hidden="true" />
        <h3 className="font-heading text-2xl font-semibold">
          {"You're on the list, "}
          {state.name}.
        </h3>
        <p className="leading-relaxed text-muted-foreground">
          {state.ticketType} ticket · {event.date} · {event.time}
        </p>
      </div>
    )
  }

  return (
    <form
      action={formAction}
      noValidate
      className="flex flex-col gap-5 rounded-lg border border-border bg-card p-6 md:p-8"
    >
      <div className="flex flex-col gap-2">
        <label htmlFor="fullName" className="text-sm font-medium">
          Full Name
        </label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          autoComplete="name"
          defaultValue={state.values?.fullName}
          required
          aria-invalid={Boolean(state.errors?.fullName)}
          aria-describedby={state.errors?.fullName ? 'fullName-error' : undefined}
          className={inputClass}
        />
        <FieldError id="fullName-error" message={state.errors?.fullName} />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-sm font-medium">
          Work Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={state.values?.email}
          required
          aria-invalid={Boolean(state.errors?.email)}
          aria-describedby={state.errors?.email ? 'email-error' : undefined}
          className={inputClass}
        />
        <FieldError id="email-error" message={state.errors?.email} />
      </div>

      <fieldset
        className="flex flex-col gap-2"
        aria-describedby={state.errors?.ticketType ? 'ticket-error' : undefined}
      >
        <legend className="pb-2 text-sm font-medium">Ticket Type</legend>
  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
  {[
  { value: 'in-person', label: 'In-Person', hint: event.venue },
  { value: 'virtual', label: 'Virtual', hint: event.online },
  ].map((option) => (
  <label
  key={option.value}
  className="flex cursor-pointer items-center gap-3 rounded-md border border-input px-4 py-3 transition-colors hover:border-primary has-[:checked]:border-primary has-[:checked]:bg-secondary has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ring"
  >
  <input
  type="radio"
  name="ticketType"
  value={option.value}
  defaultChecked={state.values?.ticketType === option.value}
  required
  aria-describedby={`ticket-${option.value}-hint`}
  className="size-4 shrink-0 accent-primary"
  />
  <span className="flex min-w-0 flex-col">
  <span className="font-heading font-semibold leading-snug">{option.label}</span>
  <span id={`ticket-${option.value}-hint`} className="text-sm leading-snug text-muted-foreground">
  {option.hint}
  </span>
  </span>
  </label>
  ))}
  </div>
        <FieldError id="ticket-error" message={state.errors?.ticketType} />
      </fieldset>

      <div className="flex flex-col gap-2">
        <label htmlFor="notes" className="text-sm font-medium">
          Dietary / Accessibility Notes{' '}
          <span className="font-normal text-muted-foreground">(optional)</span>
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          defaultValue={state.values?.notes}
          className={inputClass}
        />
      </div>

      {state.status === 'error' && state.message ? (
        <p role="alert" className="text-sm text-destructive">
          {state.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-60"
      >
        {pending ? 'Reserving…' : 'Reserve Your Seat'}
      </button>
    </form>
  )
}
