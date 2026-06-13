@AGENTS.md

# WWF NGO Website

Marketing/landing site for an NGO whose mission is **"Dignity to Those Who Keep Our Cities Clean"** — supporting sanitation workers with programs, advocacy, and community. This is a rebuild/redesign of the existing site, following the reference design at `design/full_page_website.png`.

## Tech stack

- **Next.js 16** (App Router) — note the `@AGENTS.md` rule above: this version has breaking changes vs. older Next.js. Check `node_modules/next/dist/docs/` before using unfamiliar APIs.
- **React 19**
- **TypeScript** (strict)
- **Tailwind CSS v4** — configured via CSS, not `tailwind.config.js`. Theme tokens live in `src/app/globals.css` under `@theme inline`. There is no JS config file.
- **Turbopack** for dev/build.
- **ESLint** via `eslint-config-next` (flat config in `eslint.config.mjs`).

## Commands

```bash
npm run dev      # start dev server (Turbopack) at http://localhost:3000
npm run build    # production build
npm run start    # serve production build
npm run lint     # eslint
```

## Project structure

```
src/app/
  layout.tsx       # root layout: fonts (Geist), <html>/<body>, site metadata
  page.tsx         # homepage — currently a placeholder; the redesign goes here
  globals.css      # Tailwind import + theme tokens (@theme inline)
public/
  media/
    hero_section.mp4   # hero background video (reference it as /media/hero_section.mp4)
design/
  full_page_website.png  # full-page design reference (NOT served; for reference only)
```

As sections are built, add reusable components under `src/components/` (e.g. `Hero.tsx`, `Navbar.tsx`, `Footer.tsx`) and compose them in `page.tsx`.

## Design reference & page sections

The target design (`design/full_page_website.png`) is a single long landing page, top to bottom:

1. **Navbar** — logo + nav links + a donate/CTA button.
2. **Hero** — full-bleed gradient (green → orange) over `hero_section.mp4`, headline "Dignity to Those Who Keep Our Cities Clean", and a stats row: `2014` (since), `4000+`, `9800+`, `500+`.
3. **Our Work in Action** — video/feature block.
4. **Who We Are** — text + image.
5. **Our Founder** — text + portrait.
6. **Our Vision & Mission** — two cards.
7. **Our Programs** — icon card grid.
8. **Voices of Change** — testimonial cards.
9. **Our Impact in Pictures** — image gallery grid.
10. **Join us in Making a Difference** — orange CTA band (donate / get involved).
11. **Footer** — links, contact, newsletter signup.

## Brand / visual conventions

- **Primary accent:** orange (CTAs, highlights). **Secondary:** green (hero gradient, eco/clean theme).
- Hero uses a **green→orange gradient** overlaying the looping background video.
- Generous vertical spacing between sections; each section has a centered heading with a short rule/underline accent.
- Define brand colors as Tailwind theme tokens in `globals.css` (e.g. `--color-brand-orange`, `--color-brand-green`) rather than hardcoding hex values throughout.

## Conventions

- Prefer **Server Components**; add `"use client"` only for interactivity (mobile menu, carousels, forms).
- Use the `next/image` component for images and `next/font` (Geist is already wired up in `layout.tsx`).
- Use the `@/*` import alias (maps to `src/*`).
- Keep section components self-contained and reusable; pass content via props where it helps.
- Match Tailwind v4 idioms — utility classes in markup, shared design tokens in `globals.css`. Do not create a `tailwind.config.js`.

## Notes

- `globals.css` ships with a `prefers-color-scheme: dark` block from the scaffold. This is a light-themed brand site — revisit or remove the dark-mode defaults when styling, so brand colors aren't unexpectedly inverted.
- `assest/` (the original typo folder) was reorganized: video → `public/media/`, design PNG → `design/`.
