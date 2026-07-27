# AJP Contractor Ltd — Website

Marketing site for AJP Contractor Ltd (rendering & brickwork specialists,
North West England). Built from the `design_handoff_ajp_homepage` reference.

## Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4** (CSS-first config in `src/app/globals.css`)
- **shadcn/ui** (radix-nova preset) for form primitives, sheet, button
- **Fonts:** Newsreader (serif display) + Archivo (sans UI), via `next/font`

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

## Project structure

```
src/
  app/
    layout.tsx             # fonts, metadata, <html>/<body> shell
    page.tsx               # homepage — composes the sections
    globals.css            # design tokens (brand palette, breakpoints, fonts)
    api/enquiry/route.ts   # enquiry form endpoint (logs; wire to email/CRM)
  components/
    layout/                # TopBar, Header (+ MobileMenu), Footer  → shared shell
    sections/              # Hero, TrustStrip, Services, WhyAJP, Projects,
                           # Reviews, Areas, Enquiry (+ EnquiryForm)
    site/                  # brand primitives: Logo, CTA, Placeholder, Eyebrow…
    ui/                    # shadcn/ui components
  lib/
    site.ts                # single source of truth: contact details, nav,
                           # service-area, and all section content/data
    utils.ts               # cn() helper
public/images/hero-van.png # real client hero photo
```

The **header, footer, design tokens and `lib/site.ts`** are the shared shell for
the additional pages to come (About, per-service pages, Gallery, Reviews,
Contact).

## Design notes

- **Square corners throughout** (`--radius: 0`) — part of the premium feel.
- Custom breakpoints match the handoff: `nav` = 760px (nav collapses to a
  hamburger; grids stack), `wide` = 920px (brick/footer grids narrow).
- The hero uses the photo inline on desktop and as a full-bleed background with
  a dark overlay on mobile.
- Layout toggles from the prototype live in `lib/site.ts` → `layoutFlags`
  (`showTopBar`, `showBeforeAfter`, `showAreas`).

## TODO before launch (placeholders left intentionally)

- **Images** — replace the striped placeholders with real photos (service
  cards, before/after, projects, coverage map). Drop them in `public/images/`
  and swap `<Placeholder>` for `next/image`. Source photos are in
  `../reference/source-images/`.
- **Reviews** — replace the illustrative quotes in `lib/site.ts` with the
  strongest verified Google / Checkatrade reviews.
- **Enquiry form** — `api/enquiry/route.ts` currently logs the payload. Wire it
  to an email/CRM service (e.g. Resend), handle multipart photo uploads, and add
  spam protection (honeypot / rate limit / captcha).
- **Company/About page** and the per-service pages linked from the nav/footer.
