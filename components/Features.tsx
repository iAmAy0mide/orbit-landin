import { Eyebrow } from "./Eyebrow";

const features = [
  {
    title: "Projects",
    body: "One page per client. See exactly where every project stands without asking them — or yourself.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
        <path
          d="M4 7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Invoices",
    body: "Send an invoice, watch it get opened, get paid. No separate tool, no \u201cdid you get this?\u201d follow-up.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
        <path
          d="M7 3h10a1 1 0 0 1 1 1v16l-3-2-2 2-2-2-2 2-3-2V4a1 1 0 0 1 1-1Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M9 8h6M9 12h6M9 16h3"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Timeline",
    body: "Every deadline lives in one strip that reorders itself the moment a client moves the goalposts.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.5" />
        <path
          d="M12 7.5V12l3 2"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export function Features() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow className="justify-center">What you get</Eyebrow>
        <h2 className="mt-4 text-balance font-display text-3xl font-semibold leading-tight text-paper sm:text-4xl">
          Three things, done properly. Nothing else.
        </h2>
      </div>

      <div className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.title}
            className="rounded-2xl border border-hairline bg-panel p-6"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-ember/10 text-ember-soft">
              {f.icon}
            </div>
            <h3 className="mt-5 font-display text-lg font-semibold text-paper">
              {f.title}
            </h3>
            <p className="mt-2 font-sans text-sm leading-relaxed text-ink-muted">
              {f.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
