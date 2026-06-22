export function SiteFooter() {
  return (
    <footer className="border-t border-hairline px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-mono text-xs tracking-[0.18em] text-ink-faint">
          ORBIT<span className="text-ember">.</span>
        </p>
        <p className="font-sans text-xs text-ink-faint">
          © 2026 Orbit. Built for solo freelancers.
        </p>
        <div className="flex gap-5 font-sans text-xs text-ink-faint">
          <a href="#" className="transition hover:text-ink-muted">
            Privacy
          </a>
          <a href="#" className="transition hover:text-ink-muted">
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}
