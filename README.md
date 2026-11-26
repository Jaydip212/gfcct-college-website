# GFCCT College Website — Premium Redesign (Demo)

A frontend-first redesign concept for **Greenfingers College of Computer and Technology (GFCCT), Akluj** — built as a premium, university-grade website that can later be connected to a real backend without rewriting the UI.

> **Status: demo phase.** No backend, database, authentication or API routes are implemented. Enquiry forms validate in the browser and intentionally do not transmit data. The official website at [gfcct.in](https://gfcct.in) is untouched.

![Homepage hero](docs/preview-hero.png)

---

## 1. What this is

| | |
|---|---|
| Client | Greenfingers College of Computer and Technology, Akluj (concept) |
| Studio | Jayvik Labs |
| Scope | Complete public website — 15 routes, responsive, accessible, SEO-ready |
| Phase | Frontend demo for review by the Principal and management |
| Data | Typed static content modules (no database) |
| Repository | `gfcct-college-website` |

The visual language follows a supplied reference: a deep dark-teal page field, a large warm-white editorial container, serif academic typography with a gold marker highlight, large campus photography and a floating Course Finder card.

---

## 2. Stack

- **Next.js 16** (App Router, React Server Components)
- **React 19** + **TypeScript 5.9** (strict)
- **Tailwind CSS 4** with a token-based `@theme` design system
- **Lucide React** for icons
- `next/font` — **Lora** (serif) + **Inter** (sans), self-hosted at build time
- Motion: CSS transitions + a small `IntersectionObserver` reveal component (no animation library, to keep the bundle lean and respect `prefers-reduced-motion`)

No state manager, no UI kit, no CSS-in-JS runtime.

---

## 3. Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run lint       # ESLint (flat config)
npm run typecheck  # tsc --noEmit
```

Node 20+ is required (developed on Node 24).

### Environment variables

| Variable | Purpose | Default |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical origin used for metadata, sitemap and robots | `https://gfcct-college-website.vercel.app` |

Copy `.env.example` to `.env.local` when deploying under a different domain.

---

## 4. Routes

| Route | Purpose |
|---|---|
| `/` | Homepage: hero, Course Finder, intro, programmes, why GFCCT, campus life, placements, news, admissions CTA |
| `/about` | History, vision, mission, values, Principal's message, CDC message |
| `/academics` | Programme overview, departments, academic resources |
| `/courses` | Searchable, filterable programme list |
| `/courses/[slug]` | BCA, B.Sc. (ECS), M.Sc. (CS) detail pages |
| `/departments` | Three departments with HODs |
| `/departments/[slug]` | Department detail, faculty, facilities |
| `/faculty` | Searchable directory of 36 teaching faculty + support staff |
| `/admissions` | Process, eligibility, reservation policy, documents, enquiry form |
| `/placements` | Year-wise placement lists, committee, support |
| `/student-life` | NSS, sports, culture, library, clubs |
| `/news` | News and notices, recent events |
| `/news/[slug]` | News detail |
| `/naac-iqac` | Accreditation facts, IQAC table, documents, statutory cells |
| `/contact` | Address, phone, email, map, desk routing |
| `not-found` | 404 |
| `sitemap.xml`, `robots.txt`, `icon.png` | Generated metadata routes |

Legacy WordPress URLs (`/about-institute`, `/teaching-faculty`, `/bca-profile`, …) are redirected in `next.config.ts`.

---

## 5. Architecture

```
src/
  app/                 routes (server components by default)
  components/
    cards/             CourseCard, NewsCard
    layout/            PageShell, SiteHeader, MobileMenu, SearchDialog, SiteFooter
    ui/                SectionHeading, ButtonLink, PageHeader, Reveal
    course-finder.tsx  floating Course Finder (client)
    course-explorer.tsx, faculty-directory.tsx, news-list.tsx, enquiry-form.tsx
  data/                typed content: courses, departments, faculty, news, notices, admissions, iqac, site
  lib/
    content/           content access layer (async accessors)
    search-index.ts    derived search index
    seo.ts             metadata + JSON-LD helpers
    fonts.ts
  types/content.ts     domain interfaces
```

### Backend-ready by design

Every page reads content through `src/lib/content/index.ts`:

```ts
export async function getCourses(): Promise<Course[]> {
  return courses; // demo phase: static module
}
```

When the backend phase begins, **only these function bodies change** (e.g. to Supabase queries). Pages, components and types stay as they are. This is why:

- data lives outside components,
- every domain object has a `Course` / `Department` / `FacultyMember` / `NewsItem` / `AdmissionEnquiry` interface,
- accessors are already async and return plain serialisable objects,
- search is derived from data rather than hard-coded.

`AdmissionEnquiry` and `EnquiryErrors` already model the future POST payload; the form simulates pending/success states so the network call can be dropped in.

---

## 6. Design system

| Token | Value | Use |
|---|---|---|
| `deep` | `#072b27` | Page field, footer, dark panels |
| `pine` | `#14524a` | Secondary actions, accents |
| `cream` | `#f8f4ea` | Main container |
| `cream-2` / `line` | `#f1ebdc` / `#ded6c3` | Alternating bands, hairlines |
| `ink` / `ink-soft` | `#14201e` / `#4d5a54` | Text hierarchy |
| `gold` | `#f2c14e` | Marker highlight, accents |

- **Serif** (Lora): hero, section headings, programme names, pull quotes.
- **Sans** (Inter): navigation, body, forms, labels.
- **Marker highlight**: `.marker-hl` — two irregular pseudo-element layers behind the word, never covering the x-height.
- **Container**: rounded 22–38px, max 1480px, sitting on the teal field.
- **Motion**: 0.75s reveals, 300ms hovers, all disabled under `prefers-reduced-motion`.

Details in [`docs/DESIGN-SYSTEM.md`](docs/DESIGN-SYSTEM.md).

---

## 7. Content integrity

Nothing about the college is invented. Courses, intake, eligibility, faculty names, IQAC composition, contact details and placement links come from the published pages of `gfcct.in`; every claim is traced in [`docs/CONTENT-SOURCES.md`](docs/CONTENT-SOURCES.md).

Deliberately **not** published:

- placement percentages, salary figures or recruiter logos (not published by the college),
- faculty photographs, academic ranks and qualifications beyond what is printed,
- accreditation cycle dates, awards or rankings,
- admission dates for the current cycle.

Where the published site is silent, the demo says so in the interface instead of filling the gap.

### Photography

The demo uses five genuine photographs from the college's own media library, colour-graded and cropped to remove camera stamps. They are **temporary stand-ins**:

| File | Source | Note |
|---|---|---|
| `campus-hero.jpg` | GFCCT lecture hall photo | Replace with an architectural exterior shot |
| `campus-exterior.jpg` | GFCCT building, Shivratna Knowledge City | Wide campus shot |
| `life-*.jpg` | GFCCT library, sports, cultural, NSS photos | Low-resolution originals |
| `principal.jpg` | Portrait from the Principal's message page | 300×300 source |

A professional photo shoot is recommended before launch. See [`docs/CONTENT-SOURCES.md`](docs/CONTENT-SOURCES.md#photography) for the replacement spec.

---

## 8. Testing

Run on the production build in this workspace:

| Check | Result |
|---|---|
| `next build` | Pass — 27 static routes generated |
| `tsc --noEmit` | Pass — 0 errors |
| `eslint .` | Pass — 0 errors, 0 warnings |
| Responsive audit at 360 / 390 / 768 / 1024 / 1280 / 1440 px | Pass — `scrollWidth` equals viewport at every width |
| Console errors across 12 routes | None |
| Broken images across 12 routes | None |
| One `h1` per page, skip link present | Pass |
| Course Finder → `/courses?q=BCA` | Pass — BCA ranks first |
| Level filter (Postgraduate) | Pass — only M.Sc. (CS) |
| Site search dialog + keyboard (arrows, Enter, Esc) | Pass |
| Mobile menu opens; Esc closes | Pass |
| Enquiry form: empty submit, invalid email, valid submit | Pass — 4 field errors, then demo success state |
| Lighthouse (homepage, mobile emulation, production build) | Performance **98** · Accessibility **100** · Best Practices **96** · SEO **100** |

---

## 9. Known limitations (demo phase)

- Enquiry form validates but **does not submit** — clearly labelled in the UI.
- No authentication, admin panel, CMS or database.
- News, events and notices are the dated public archive; live feeds arrive with the backend.
- Search is client-side over a static index (~65 records).
- Faculty designations are limited to Principal / Head of Department / Faculty because ranks are not published.
- Lighthouse was run once on the homepage against the production build; other routes were not audited individually.
---

## 10. Deployment

Vercel (recommended):

1. Push the repository to GitHub.
2. Import it in Vercel; the framework is detected as Next.js.
3. Set `NEXT_PUBLIC_SITE_URL` to the deployment domain.
4. Deploy — no other configuration or secrets are required.

The build is fully static except for the dynamically rendered route segments that read local data. No server-only services are used.

---

## 11. Next phase — backend

Planned once the demo is approved:

1. Supabase project with tables for programmes, departments, faculty, news, events, notices, enquiries and documents.
2. Replace `src/lib/content/*` accessors with queries; keep signatures.
3. `/api/enquiries` route with server-side validation, rate limiting and email notification.
4. Authenticated admin area for the college office (Supabase Auth + role-based access).
5. Media storage for campus photography; remove the placeholder policy.
6. Draft/preview workflow and audit trail for notices.

See [`docs/BACKEND-PLAN.md`](docs/BACKEND-PLAN.md).

---

## 12. Licence and attribution

Concept work prepared by Jayvik Labs for GFCCT. Institutional content, name, logo and photographs belong to Greenfingers College of Computer and Technology and Shri Shivparvati Sarvajanik Vikas Trust. This repository is not the official website and must not be presented as such until approved and deployed by the college.
