# Opsync

Project intelligence for teams that ship. This is the Opsync landing page:
a single editorial page with a working waitlist form.

- Live site: https://opsync-io.vercel.app/
- Repository: https://github.com/MuhammadTanveerAbbas/opsync

## Stack

- Next.js 14 (App Router)
- TypeScript (strict)
- Tailwind CSS
- Framer Motion (FAQ accordion)
- Lucide icons

## Design language

A monochrome, paper-toned editorial system:

- Paper `#FCFCFD`, ink `#1C2024`, hairline borders `#E8E8EC`, night `#111113`
- Geist for text and UI, Source Serif 4 for the big statements, Geist Mono for labels
- Hairline grid frames, two radii (8px cards, pill buttons), no gradients

Fonts load from Google Fonts with a CSS `@import` in `src/app/globals.css`.

## Page sections

The page is composed in `src/app/page.tsx`, in this order:

| # | Section | Component | Purpose |
|---|---------|-----------|---------|
| 1 | Hero | `Hero.tsx` | Headline, promise, primary action |
| 2 | Our thesis | `Thesis.tsx` | The three problems Opsync answers |
| 3 | The method | `Method.tsx` | Plan and track, the two habits |
| 4 | The platform | `Platform.tsx` | Board mock plus what the view does |
| 5 | The anatomy | `Anatomy.tsx` | Board, timeline and log as three readings |
| 6 | Field notes | `FieldNotes.tsx` | What changes: status, blockers, decisions |
| 7 | Principles | `Principles.tsx` | The four rules the product keeps |
| 8 | The maker | `Maker.tsx` | Who builds Opsync |
| 9 | The name | `Name.tsx` | Ops plus Sync, the two halves |
| 10 | FAQ | `FAQs.tsx` | Accordion with straight answers |
| 11 | Get started | `Close.tsx` | Waitlist form on the night band |

`Nav.tsx` holds the sticky navigation and `SiteFooter.tsx` the footer with the
oversized wordmark. Shared primitives (`Container`, `Cross`, `SectionLabel`,
`SyncMark`, `Wordmark`) live in `src/components/ui.tsx`.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Production build:

```bash
npm run build
npm run start
```

## Waitlist API

`POST /api/waitlist` in `src/app/api/waitlist/route.ts` accepts JSON:

```json
{ "email": "you@company.com" }
```

Responses:

- `201` accepted
- `422` invalid email
- `400` body is not JSON

Right now the route logs the email to the server console. Connect a real
destination (for example Resend) where the comment marks it.

## Project structure

```text
src/
  app/
    api/waitlist/route.ts   waitlist endpoint
    globals.css             design tokens, type scale, component utilities
    layout.tsx              metadata and root layout
    page.tsx                composes every section
  components/
    ...                     one file per section, plus ui.tsx and BoardMock.tsx
  lib/
    utils.ts                cn() helper (clsx + tailwind-merge)
```

## Author

Muhammad Tanveer Abbas.
