"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Eyebrow } from "./Eyebrow";

// Swap for your real launch date — this is the single source of truth
// for both the eyebrow copy in Hero and the countdown below.
const LAUNCH_DATE = new Date("2026-08-03T09:00:00-07:00");

function getTimeLeft(target: Date) {
  const diff = Math.max(0, target.getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-hairline bg-panel font-mono text-2xl font-medium text-paper sm:h-20 sm:w-20 sm:text-3xl">
        {String(value).padStart(2, "0")}
      </div>
      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">
        {label}
      </span>
    </div>
  );
}

export function WaitlistCTA() {
  const [time, setTime] = useState(() => getTimeLeft(LAUNCH_DATE));
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft(LAUNCH_DATE)), 1000);
    return () => clearInterval(id);
  }, []);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email) return;
    // Wire this up to your waitlist endpoint of choice (Resend, a Sheet,
    // a Supabase table — whatever you're using) before going live.
    setJoined(true);
  }

  return (
    <section id="waitlist" className="px-6 py-24">
      <div className="mx-auto max-w-2xl rounded-3xl border border-hairline bg-panel-2 p-8 text-center sm:p-12">
        <Eyebrow className="justify-center">Opening August 2026</Eyebrow>
        <h2 className="mt-4 text-balance font-display text-3xl font-semibold leading-tight text-paper sm:text-4xl">
          Be one of the first 200 freelancers in orbit.
        </h2>
        <p className="mt-3 font-sans text-sm leading-relaxed text-ink-muted">
          Early access opens on a first-come basis. Join now to lock in
          founding-member pricing for as long as you stay subscribed.
        </p>

        <div className="mt-8 flex justify-center gap-3 sm:gap-4">
          <CountdownUnit value={time.days} label="Days" />
          <CountdownUnit value={time.hours} label="Hours" />
          <CountdownUnit value={time.minutes} label="Min" />
          <CountdownUnit value={time.seconds} label="Sec" />
        </div>

        {joined ? (
          <p className="mt-8 font-mono text-sm text-moss-soft">
            You&apos;re on the list — we&apos;ll email you when the doors
            open.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="email" className="sr-only">
              Email address
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@yourstudio.com"
              className="w-full rounded-full border border-hairline bg-canvas px-5 py-3 font-sans text-sm text-paper placeholder:text-ink-faint focus:border-ember"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-ember px-6 py-3 font-sans text-sm font-semibold text-canvas transition hover:bg-ember-soft"
            >
              Join the waitlist
            </button>
          </form>
        )}

        <p className="mt-4 font-mono text-[11px] text-ink-faint">
          No spam. One email, the day we open the doors.
        </p>
      </div>
    </section>
  );
}
