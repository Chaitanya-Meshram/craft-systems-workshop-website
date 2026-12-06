import { schedule } from '@/lib/event'

export function Schedule() {
  return (
    <section id="schedule" aria-labelledby="schedule-title" className="scroll-mt-20 border-b border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:py-24 lg:grid-cols-12">
        <div className="flex flex-col gap-3 lg:col-span-4">
          <h2
            id="schedule-title"
            className="font-heading text-3xl font-semibold tracking-tight md:text-4xl"
          >
            What happens
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            One intensive day, from first coffee to live critique.
          </p>
        </div>

        <ol className="flex flex-col lg:col-span-8">
          {schedule.map((item) => (
            <li
              key={item.time}
              className="group grid grid-cols-[5.5rem_1fr] gap-4 border-t border-border py-6 last:border-b md:grid-cols-[8rem_1fr] md:gap-8"
            >
              <time className="font-heading text-sm font-medium tabular-nums text-primary md:text-base">
                {item.time}
              </time>
              <div className="flex flex-col gap-1">
                <h3 className="font-heading text-lg font-semibold leading-snug md:text-xl">
                  {item.title}
                </h3>
                <p className="leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
