"use client";

import { motion, type Variants } from "framer-motion";

// Each fragment starts scattered at a different offset/rotation, as if it
// were still a stray tab or sticky note, then settles into the grid —
// the page performing the product's actual promise.
const scatter = [
  { x: -120, y: -60, rotate: -10 },
  { x: 130, y: -90, rotate: 8 },
  { x: -90, y: 70, rotate: 6 },
  { x: 140, y: 60, rotate: -7 },
  { x: -150, y: 10, rotate: 4 },
  { x: 100, y: -20, rotate: -5 },
  { x: -60, y: -100, rotate: 9 },
  { x: 70, y: 100, rotate: -8 },
];

function fragment(i: number): Variants {
  const s = scatter[i % scatter.length];
  return {
    hidden: { opacity: 0, scale: 0.92, x: s.x, y: s.y, rotate: s.rotate },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      y: 0,
      rotate: 0,
      transition: { type: "spring", stiffness: 170, damping: 18 },
    },
  };
}

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.045, delayChildren: 0.1 } },
};

const clients = [
  { name: "Reyes & Co", initials: "RC", status: "Active" },
  { name: "Maya Studio", initials: "MS", status: "Active" },
  { name: "Nordvik", initials: "NV", status: "On hold" },
];

const projects = [
  { name: "Brand refresh", client: "Reyes & Co", pct: 80, tag: "Review" },
  { name: "Landing rebuild", client: "Maya Studio", pct: 45, tag: "In progress" },
  { name: "Q3 social kit", client: "Nordvik", pct: 100, tag: "Done" },
];

const invoices = [
  { id: "INV-014", client: "Reyes & Co", amount: "1,240", status: "Sent" },
  { id: "INV-013", client: "Maya Studio", amount: "640", status: "Paid" },
  { id: "INV-012", client: "Nordvik", amount: "2,100", status: "Draft" },
];

const tagColor: Record<string, string> = {
  Review: "text-ember-soft bg-ember/10",
  "In progress": "text-ink-muted bg-paper/10",
  Done: "text-moss-soft bg-moss/15",
  Sent: "text-ember-soft bg-ember/10",
  Paid: "text-moss-soft bg-moss/15",
  Draft: "text-canvas/50 bg-canvas/5",
  Active: "text-moss-soft bg-moss/15",
  "On hold": "text-canvas/50 bg-canvas/5",
};

export function DashboardPreview() {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      variants={container}
      className="relative mx-auto w-full max-w-4xl rounded-2xl border border-hairline bg-panel p-2 shadow-paper sm:p-3"
    >
      <div className="rounded-xl border border-hairline-soft bg-paper text-canvas">
        {/* chrome */}
        <motion.div
          variants={fragment(0)}
          className="flex items-center justify-between border-b border-canvas/10 px-5 py-3"
        >
          <div className="flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-canvas/60">
            <span className="h-2 w-2 rounded-full bg-ember" />
            ORBIT — THIS WEEK
          </div>
          <div className="flex -space-x-2">
            {["MS", "RC", "NV"].map((i) => (
              <span
                key={i}
                className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-paper bg-canvas font-mono text-[9px] font-medium text-paper"
              >
                {i}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-px bg-canvas/10 sm:grid-cols-3">
          {/* Clients */}
          <div className="bg-paper p-4">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-canvas/50">
              Clients
            </p>
            <div className="flex flex-col gap-2">
              {clients.map((c, i) => (
                <motion.div
                  key={c.name}
                  variants={fragment(i + 1)}
                  className="flex items-center gap-2 rounded-lg border border-canvas/10 bg-canvas/[0.03] px-2.5 py-2"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-canvas/10 font-mono text-[9px] font-medium text-canvas/70">
                    {c.initials}
                  </span>
                  <span className="flex-1 truncate text-xs font-medium">
                    {c.name}
                  </span>
                  <span
                    className={`shrink-0 rounded-full px-1.5 py-0.5 font-mono text-[9px] ${tagColor[c.status]}`}
                  >
                    {c.status}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div className="bg-paper p-4">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-canvas/50">
              Projects
            </p>
            <div className="flex flex-col gap-2">
              {projects.map((p, i) => (
                <motion.div
                  key={p.name}
                  variants={fragment(i + 4)}
                  className="rounded-lg border border-canvas/10 bg-canvas/[0.03] px-2.5 py-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-xs font-medium">
                      {p.name}
                    </span>
                    <span
                      className={`shrink-0 rounded-full px-1.5 py-0.5 font-mono text-[9px] ${tagColor[p.tag]}`}
                    >
                      {p.tag}
                    </span>
                  </div>
                  <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-canvas/10">
                    <div
                      className="h-full rounded-full bg-ember-deep"
                      style={{ width: `${p.pct}%` }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Invoices */}
          <div className="bg-paper p-4">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-canvas/50">
              Invoices
            </p>
            <div className="flex flex-col gap-2">
              {invoices.map((inv, i) => (
                <motion.div
                  key={inv.id}
                  variants={fragment(i + 7)}
                  className="flex items-center justify-between gap-2 rounded-lg border border-canvas/10 bg-canvas/[0.03] px-2.5 py-2"
                >
                  <div className="min-w-0">
                    <p className="truncate font-mono text-[10px] text-canvas/60">
                      {inv.id}
                    </p>
                    <p className="truncate text-xs font-medium">
                      ${inv.amount}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-1.5 py-0.5 font-mono text-[9px] ${tagColor[inv.status]}`}
                  >
                    {inv.status}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          variants={fragment(2)}
          className="flex items-center gap-2 border-t border-canvas/10 px-5 py-2.5 font-mono text-[10px] text-canvas/45"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-moss" />
          Synced just now — nothing to chase today
        </motion.div>
      </div>
    </motion.div>
  );
}
