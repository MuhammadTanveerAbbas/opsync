<div align="center">
  <img src="public/image.png" alt="Opsync Icon" width="100" height="100" />
</div>

<div align="center">
  <h1 align="center">Opsync - Project Intelligence for Teams That Ship</h1>
  <p align="center">
    A clean, editorial <strong>project intelligence landing page</strong> built to communicate clarity, speed, and trust to modern shipping teams.
  </p>
  <div align="center">
    <img src="https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white&style=for-the-badge" height="40" alt="Next.js logo" />
    <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white&style=for-the-badge" height="40" alt="TypeScript logo" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=black&style=for-the-badge" height="40" alt="Tailwind CSS logo" />
    <img src="https://img.shields.io/badge/Framer_Motion-EF0082?logo=framer&logoColor=white&style=for-the-badge" height="40" alt="Framer Motion logo" />
  </div>
</div>

---

### What is it

**Opsync** is a single editorial landing page for a project intelligence product built for fast-moving teams.
It communicates the product's value through structured sections, a working waitlist form, and a sharp monochrome design system.

- Live site: https://opsync-io.vercel.app/
- Repository: https://github.com/MuhammadTanveerAbbas/opsync

---

### Why it exists

Fast teams lose time not because they lack tools, but because their tools don't stay in sync.
**Opsync** is built around the idea that planning and tracking should live together, so nothing falls through the cracks between standups and sprints.

---

### The Problem

Most project tools today:
- Scatter context across too many places
- Require constant status meetings to stay aligned
- Fail to surface blockers, decisions, and progress in one readable view

---

### The Solution

**Opsync** brings it together with:
- One board that shows plan, progress, and blockers at a glance
- A timeline and log as two additional readings of the same data
- Field notes that capture status, blockers, and decisions as they happen
- A waitlist form to capture early interest from teams ready to ship

---

### Result

A focused, fast-loading marketing page that:
- Communicates the product thesis clearly and without noise
- Guides visitors through the method, platform, and principles
- Converts interest into waitlist signups through a working API endpoint

---

### Technology Used

**Framework:** Next.js 14 (App Router)
**Language:** TypeScript (strict)
**Styling:** Tailwind CSS
**Animation:** Framer Motion (FAQ accordion)
**Icons:** Lucide React
**Deployment:** Vercel

---

### Design Language

A monochrome, paper-toned editorial system:

- Paper `#FCFCFD`, ink `#1C2024`, hairline borders `#E8E8EC`, night `#111113`
- Geist for text and UI, Source Serif 4 for big statements, Geist Mono for labels
- Hairline grid frames, two radii (8px cards, pill buttons), no gradients

---

### Page Sections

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

---

### Project Structure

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

---

### Waitlist API

`POST /api/waitlist` accepts JSON:

```json
{ "email": "you@company.com" }
```

Responses:

- `201` accepted
- `422` invalid email
- `400` body is not JSON

---

### Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/MuhammadTanveerAbbas/opsync.git
   cd opsync
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Access the app**
   Visit **[http://localhost:3000](http://localhost:3000)** in your browser.

---

### License

Licensed under the **MIT License** open for personal, educational, and commercial use.

---

<div align="center">
Designed and Developed with focus by <strong>Muhammad Tanveer Abbas</strong>
</div>
