import { Eyebrow } from "./Eyebrow";

const scattered = [
  { label: "Notion — client tracker (old)", rotate: -3 },
  { label: "Gmail — \"re: re: invoice??\"", rotate: 2 },
  { label: "pricing_v14_FINAL_final.xlsx", rotate: -2 },
  { label: "Stripe — unread", rotate: 3 },
  { label: "Sticky note on monitor", rotate: -4 },
  { label: "Calendar reminder, ignored", rotate: 2 },
];

export function Problem() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow className="justify-center">The old way</Eyebrow>
        <h2 className="mt-4 text-balance font-display text-3xl font-semibold leading-tight text-paper sm:text-4xl">
          Right now, your business lives in six different places.
        </h2>
        <p className="mt-4 text-balance font-sans text-base leading-relaxed text-ink-muted">
          None of them talk to each other. So every status update means
          re-opening three tabs and hoping you remember which version is
          current.
        </p>
      </div>

      <div className="mx-auto mt-12 flex max-w-3xl flex-wrap items-center justify-center gap-3">
        {scattered.map((item) => (
          <span
            key={item.label}
            style={{ transform: `rotate(${item.rotate}deg)` }}
            className="rounded-md border border-hairline bg-panel px-3.5 py-2 font-mono text-xs text-ink-muted shadow-[0_6px_16px_-8px_rgba(0,0,0,0.6)]"
          >
            {item.label}
          </span>
        ))}
      </div>
    </section>
  );
}
