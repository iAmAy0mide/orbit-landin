import { Eyebrow } from "./Eyebrow";

const plans = [
  {
    name: "Solo",
    blurb: "For one freelancer running their own show.",
    price: "9",
    was: "15",
    features: [
      "Up to 5 active clients",
      "Unlimited invoices",
      "Self-reordering timeline",
      "1 seat",
    ],
    highlight: true,
  },
  {
    name: "Studio",
    blurb: "For a small studio with a couple of hands on deck.",
    price: "24",
    was: "39",
    features: [
      "Unlimited clients",
      "Up to 3 seats",
      "Custom invoice branding",
      "Priority support",
    ],
    highlight: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="px-6 py-20">
      <div className="mx-auto max-w-3xl text-center">
        <Eyebrow className="justify-center">Early access pricing</Eyebrow>
        <h2 className="mt-4 text-balance font-display text-3xl font-semibold leading-tight text-paper sm:text-4xl">
          Lock in founding-member pricing before we open the doors.
        </h2>
        <p className="mt-4 text-balance font-sans text-base leading-relaxed text-ink-muted">
          Early-access pricing is held for as long as you keep your
          subscription active — even after the public price goes up.
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-2">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`flex flex-col rounded-2xl border p-6 ${
              plan.highlight
                ? "border-ember/40 bg-panel-2"
                : "border-hairline bg-panel"
            }`}
          >
            {plan.highlight && (
              <span className="mb-4 inline-flex w-fit rounded-full bg-ember/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ember-soft">
                Most freelancers
              </span>
            )}
            <h3 className="font-display text-xl font-semibold text-paper">
              {plan.name}
            </h3>
            <p className="mt-1 font-sans text-sm text-ink-muted">
              {plan.blurb}
            </p>

            <div className="mt-5 flex items-baseline gap-2">
              <span className="font-mono text-3xl font-medium text-paper">
                ${plan.price}
              </span>
              <span className="font-mono text-sm text-ink-faint line-through">
                ${plan.was}
              </span>
              <span className="font-mono text-xs text-ink-faint">/mo</span>
            </div>

            <ul className="mt-6 flex flex-1 flex-col gap-2.5">
              {plan.features.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2 font-sans text-sm text-ink-muted"
                >
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    className="mt-0.5 h-4 w-4 shrink-0 text-moss-soft"
                  >
                    <path
                      d="M4 10.5 8 14l8-8"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>

            <a
              href="#waitlist"
              className={`mt-6 rounded-full px-4 py-2.5 text-center font-sans text-sm font-semibold transition ${
                plan.highlight
                  ? "bg-ember text-canvas hover:bg-ember-soft"
                  : "bg-paper/5 text-paper hover:bg-paper/10"
              }`}
            >
              Reserve {plan.name} pricing
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
