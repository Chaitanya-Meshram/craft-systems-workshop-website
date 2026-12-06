export function SiteHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <a
          href="#top"
          className="flex min-w-0 items-center gap-2 font-heading text-sm font-semibold tracking-tight"
        >
          <span aria-hidden="true" className="grid shrink-0 grid-cols-2 gap-0.5">
            <span className="size-2 rounded-sm bg-primary" />
            <span className="size-2 rounded-sm bg-primary/40" />
            <span className="size-2 rounded-sm bg-primary/40" />
            <span className="size-2 rounded-sm bg-primary" />
          </span>
          <span className="whitespace-nowrap max-[379px]:sr-only">Craft Systems at Scale</span>
        </a>
        <nav aria-label="Primary" className="flex items-center gap-6">
          <ul className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            <li>
              <a href="#schedule" className="hover:text-foreground">
                Schedule
              </a>
            </li>
            <li>
              <a href="#speakers" className="hover:text-foreground">
                Speakers
              </a>
            </li>
          </ul>
          <a
            href="#rsvp"
            className="shrink-0 whitespace-nowrap rounded-md bg-primary px-3 py-2 text-sm sm:px-4 font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Reserve Your Seat
          </a>
        </nav>
      </div>
    </header>
  )
}
