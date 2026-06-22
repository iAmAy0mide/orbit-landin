export function SiteNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-hairline/80 bg-canvas/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="font-mono text-sm font-medium tracking-[0.22em] text-ink"
        >
          ORBIT<span className="text-ember">.</span>
        </a>

        <nav className="hidden items-center gap-8 font-sans text-sm text-ink-muted md:flex">
          <a href="#how-it-works" className="transition hover:text-ink">
            How it works
          </a>
          <a href="#pricing" className="transition hover:text-ink">
            Pricing
          </a>
          <a href="#stories" className="transition hover:text-ink">
            Stories
          </a>
        </nav>

        <a
          href="#waitlist"
          className="rounded-full bg-ember px-4 py-2 font-sans text-sm font-semibold text-canvas transition hover:bg-ember-soft"
        >
          Join the waitlist
        </a>
      </div>
    </header>
  );
}
