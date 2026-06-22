import { Eyebrow } from "./Eyebrow";
import { DashboardPreview } from "./DashboardPreview";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-16 pb-20 sm:pt-24">
      <div className="mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
        <Eyebrow>Early access opens August 2026</Eyebrow>

        <h1 className="mt-6 max-w-3xl text-balance font-display text-[2.5rem] font-semibold leading-[1.08] tracking-tight text-paper sm:text-6xl">
          Your freelance business, out of the tabs and into{" "}
          <span className="italic text-ember-soft">orbit.</span>
        </h1>

        <p className="mt-6 max-w-xl text-balance font-sans text-base leading-relaxed text-ink-muted sm:text-lg">
          Orbit pulls your projects, client threads, and invoices out of
          scattered docs and into one calm view that&apos;s always
          up to date — so the only thing left to chase is the work.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <a
            href="#waitlist"
            className="rounded-full bg-ember px-6 py-3 font-sans text-sm font-semibold text-canvas transition hover:bg-ember-soft"
          >
            Join the waitlist
          </a>
          <a
            href="#how-it-works"
            className="font-sans text-sm font-medium text-ink-muted underline-offset-4 transition hover:text-ink hover:underline"
          >
            See how it works ↓
          </a>
        </div>

        <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-faint">
          Built for solo studios — not agency dashboards
        </p>
      </div>

      <div className="mt-14 px-6" id="how-it-works">
        <DashboardPreview />
      </div>
    </section>
  );
}
