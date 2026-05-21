# Jackie Longo — An Editorial Portfolio

A cinematic, hand-crafted portfolio redesign for **Jackie Longo**, journalist & communications professional. Designed to feel like a luxury magazine you can scroll — not a template.

> Inspired by the structure & content of `writtenbyjackie.com`. Everything else (layout, art direction, motion, copy) is purpose-built for this redesign.

---

## Stack

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS 3** (custom design tokens, no plugin bloat)
- **Framer Motion** (reveal animations, parallax, sticky scroll, magnetic UI)
- **Lenis** (buttery smooth inertial scrolling)
- **next/font** for Fraunces, Instrument Serif, Inter & JetBrains Mono

## Design system

- **Palette** — `ink` (matte black), `bone` (soft beige), `ember` (muted gold), `rust` (warm orange accent)
- **Typography** — `Fraunces` for editorial serif headlines, `Instrument Serif` for italic display, `Inter` for body, `JetBrains Mono` for labels
- **Motion** — Lenis-driven smooth scroll, IntersectionObserver-triggered text reveals (mask-clip), parallax, sticky storytelling, magnetic cursor

## Sections (in order)

1. **Loader** — animated cinematic intro with progress + tagline
2. **Navigation** — sticky bar, NY clock, full-screen menu with serif index
3. **Hero** — fullscreen cinematic with masked text reveal & parallax portrait
4. **Story / About** — editorial split, sticky pull-quote, "Beliefs" grid, press marquee
5. **Selected Work** — four projects rendered in four **different asymmetric layouts**
6. **Writing** — sticky horizontal-scroll dispatches with varying heights
7. **By the Numbers** — animated counters on warm bone backdrop
8. **Services** — editorial list with hover-floating preview, no cards
9. **Career** — sticky timeline with progress rail
10. **Testimonials** — magazine spread with rotating quotes
11. **Contact** — dramatic stroke-text background + magnetic CTA
12. **Footer** — full marquee + index + live clock

## Custom interactions

- Custom **mix-blend cursor** that morphs into `view`, `link`, and `drag` variants via `data-cursor` attributes
- **Magnetic buttons** with spring-tracked offsets
- **Text reveal** (word-by-word mask animation) on every headline
- **Scroll-linked parallax** for hero image, project covers, timeline rail, contact backdrop
- **Sticky horizontal scroll** in Writing section
- **Sticky storytelling** in Experience timeline (rail + per-item scroll opacity)
- **Animated counter** in Stats section
- **Editorial loader** with progress + cinematic curtain exit

## Running it

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## Build

```bash
npm run build
npm start
```

## Notes on assets

The portfolio uses Unsplash hotlinks for editorial photography in dev. Replace `lib/data.ts` images with locally hosted optimized assets (in `public/`) before production.

## Accessibility

- Honors `prefers-reduced-motion` (disables Lenis & global animations)
- Cursor reverts to native on touch / coarse-pointer devices
- Semantic landmarks (`<header>`, `<main>`, `<footer>`, `<section>` with ids)
- Color pairs meet AA contrast on body copy
