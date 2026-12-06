import { speakers } from '@/lib/event'

function initials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
}

export function Speakers() {
  return (
    <section
      id="speakers"
      aria-labelledby="speakers-title"
      className="scroll-mt-20 border-b border-border bg-secondary"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-16 md:py-24">
        <h2
          id="speakers-title"
          className="font-heading text-3xl font-semibold tracking-tight md:text-4xl"
        >
          Speakers
        </h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {speakers.map((speaker) => (
            <li
              key={speaker.name}
              className="flex items-center gap-4 rounded-lg border border-border bg-card p-5"
            >
              <span
                aria-hidden="true"
                className="grid size-14 shrink-0 place-items-center rounded-full bg-primary font-heading text-lg font-semibold text-primary-foreground"
              >
                {initials(speaker.name)}
              </span>
              <div className="flex flex-col gap-0.5">
                <p className="font-heading text-lg font-semibold">{speaker.name}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {speaker.role}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
