# Orbit — landing page (concept build)

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Notes

- **Tailwind v4**: all design tokens (colors, fonts) live in `app/globals.css`
  under `@theme` — no `tailwind.config.js`. If you add new colors/fonts,
  add them there as `--color-*` / `--font-*` variables.
- **Fonts**: Fraunces (display), Inter (body), IBM Plex Mono (every number
  on the page — prices, invoice IDs, the countdown) — loaded via
  `next/font/google` in `app/layout.tsx`. Needs internet access at build
  time to fetch the font files; works out of the box on Vercel/local dev.
- **Launch date**: set in `components/WaitlistCTA.tsx` as `LAUNCH_DATE`.
  Update the eyebrow copy in `Hero.tsx` and `WaitlistCTA.tsx` to match.
- **Waitlist form**: `handleSubmit` in `WaitlistCTA.tsx` is stubbed —
  wire it to whatever you're using to collect emails (Resend, a
  Supabase table, a Google Sheet, etc.) before this goes live.
- **Testimonials**: placeholder quotes for this concept build, not real
  customers — swap in real ones (or keep framing it as a concept demo)
  per your usual practice.
