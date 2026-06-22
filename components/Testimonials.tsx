import { Eyebrow } from "./Eyebrow";

// Illustrative quotes for this concept build — not real customers.
const quotes = [
  {
    name: "Dara O.",
    role: "Freelance brand designer",
    quote:
      "I used to keep client status in my head. Now I just look at one screen before every call instead of scrolling through old emails.",
  },
  {
    name: "Theo M.",
    role: "Independent web developer",
    quote:
      "The invoice view alone is worth it. I can finally tell who's paid without opening Stripe and my spreadsheet at the same time.",
  },
  {
    name: "Priya N.",
    role: "Freelance copywriter, solo studio",
    quote:
      "Deadlines move constantly with clients. Orbit's timeline just reorders itself instead of me redoing a calendar every Monday.",
  },
];

export function Testimonials() {
  return (
    <section id="stories" className="px-6 py-20">
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow className="justify-center">From the early list</Eyebrow>
        <h2 className="mt-4 text-balance font-display text-3xl font-semibold leading-tight text-paper sm:text-4xl">
          Built around how solo freelancers actually work.
        </h2>
      </div>

      <div className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-3">
        {quotes.map((q) => (
          <figure
            key={q.name}
            className="flex flex-col rounded-2xl border border-hairline bg-panel p-6"
          >
            <blockquote className="flex-1 font-sans text-sm leading-relaxed text-ink-muted">
              &ldquo;{q.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-moss/15 font-mono text-[10px] font-medium text-moss-soft">
                {q.name
                  .split(" ")
                  .map((p) => p[0])
                  .join("")}
              </span>
              <div>
                <p className="font-sans text-sm font-medium text-paper">
                  {q.name}
                </p>
                <p className="font-mono text-[11px] text-ink-faint">
                  {q.role}
                </p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
