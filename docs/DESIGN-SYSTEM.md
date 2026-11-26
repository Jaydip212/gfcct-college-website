# Design system

A short reference for anyone extending the GFCCT redesign.

## 1. Principles

1. **Typography, whitespace, photography.** No decorative gradients, glassmorphism or icon confetti.
2. **One strong idea per screen.** The hero carries the marker highlight; other sections stay quiet.
3. **Editorial, not dashboard.** Hairline rules instead of boxes; serif for statements, sans for utility.
4. **Warm paper on deep teal.** The page field is dark; the site itself is a warm-white sheet.
5. **Motion is a hint, never a performance.** 300–750 ms, no parallax, disabled under reduced motion.

## 2. Colour tokens

Defined in `src/app/globals.css` under `@theme` (Tailwind 4 generates utilities automatically).

| Token | Hex | Utilities | Usage |
|---|---|---|---|
| `--color-deep` | `#072b27` | `bg-deep`, `text-deep` | Page field, footer, dark panels, primary buttons |
| `--color-deep-2` | `#0b3733` | `bg-deep-2` | Reserved for layered dark surfaces |
| `--color-pine` | `#14524a` | `bg-pine`, `text-pine` | Hover states, eyebrows, small accents |
| `--color-cream` | `#f8f4ea` | `bg-cream` | Main container, footer text |
| `--color-cream-2` | `#f1ebdc` | `bg-cream-2` | Image placeholders, hover fills |
| `--color-line` | `#ded6c3` | `border-line` | Hairlines, card borders |
| `--color-ink` | `#14201e` | `text-ink` | Headings and primary text |
| `--color-ink-soft` | `#4d5a54` | `text-ink-soft` | Body copy, metadata |
| `--color-gold` | `#f2c14e` | `bg-gold`, `text-gold` | Marker highlight, accents, focus ring |
| `--color-gold-deep` | `#c99a22` | `text-gold-deep` | Large numerals on cream |

Contrast: `ink` on `cream` ≈ 13.6:1; `ink-soft` on `cream` ≈ 7.2:1; `cream` on `deep` ≈ 13.9:1. Gold is never used for body text on cream.

## 3. Typography

| Role | Family | Size | Notes |
|---|---|---|---|
| Hero H1 | Lora 500 | `clamp(2.5rem, 5.3vw, 4.35rem)` | `leading-[1.02]`, `tracking-[-0.025em]` |
| Page H1 | Lora 500 | `clamp(2.2rem, 5vw, 3.6rem)` | PageHeader |
| Section H2 | Lora 500 | `clamp(1.9rem, 3.4vw, 2.9rem)` | SectionHeading |
| Card title | Lora 500 | `1.15–1.7rem` | Programme and news cards |
| Lead paragraph | Inter 400 | `15.5–16.5px / 1.75` | Max 62ch |
| Body | Inter 400 | `13–14px` | Metadata, cards |
| Eyebrow | Inter 600 | `11px`, `tracking-[0.2em]`, uppercase | With 28px gold rule |
| Nav | Inter 500 | `13px` | Gold underline on hover/active |

Fonts are loaded with `next/font/google` (Lora + Inter, `display: swap`), which self-hosts the files at build time — no runtime request to Google.

## 4. Layout

- Page shell: `bg-deep`, padding 8–24px, rounded 22/30/38px container, max 1480px.
- Content grid: max 1240px, padding 20/32/48px.
- Vertical rhythm: sections `py-16` → `py-24`; card padding 24–28px.
- Breakpoints tested: 360, 390, 768, 1024, 1280, 1440.
- Hero: two columns from `lg` (1.04fr / 0.96fr); stacked below. Floating card is absolute only at `lg+`, normal flow on mobile.

## 5. Components

| Component | File | Notes |
|---|---|---|
| `PageShell` / `Container` | `components/layout/page-shell.tsx` | Shell uses `overflow-clip` so `position: sticky` header still works |
| `SiteHeader` | `components/layout/site-header.tsx` | Sticky, blurred cream, client (menu + search state) |
| `MobileMenu` | `components/layout/mobile-menu.tsx` | Full-screen dialog, Esc closes, scroll lock, focus on close button |
| `SearchDialog` | `components/layout/search-dialog.tsx` | ⌘/Ctrl-free command palette: arrows, Enter, Esc |
| `CourseFinder` | `components/course-finder.tsx` | Submits to `/courses?q=…`; chips deep-link to filtered views |
| `CourseExplorer` | `components/course-explorer.tsx` | Client filter + URL sync via `history.replaceState` |
| `FacultyDirectory` | `components/faculty-directory.tsx` | Search + department chips, initials avatars |
| `EnquiryForm` | `components/enquiry-form.tsx` | Full validation, pending and success states, demo notice |
| `Reveal` | `components/ui/reveal.tsx` | IntersectionObserver, one-shot, reduced-motion safe |

## 6. Marker highlight

`.marker-hl` wraps a word in a span with two pseudo-element layers:

- a 0.4em gold block with asymmetric border-radius and a −0.8° rotation (the marker stroke),
- a thin 0.1em overlay at 0.34em for the irregular second pass.

It uses `z-index: -1` with `isolation: isolate` so it sits behind the glyphs without breaking stacking contexts. Never apply to a whole heading — one or two words maximum.

## 7. Accessibility

- Skip link to `#main`.
- Landmarks: `header`, `nav[aria-label]`, `main`, `footer`; one `h1` per page.
- All form fields have visible labels, `aria-invalid` and `aria-describedby` error text.
- Search dialog and mobile menu are `role="dialog" aria-modal`, close on Esc, lock body scroll.
- Focus ring: 2px gold with 3px offset.
- `prefers-reduced-motion` disables reveals, transitions and smooth scrolling.
- Address uses `<address>`; tables use `<caption>`, `<th scope>`.
- Icons are `aria-hidden`; icon-only buttons carry `aria-label`.

## 8. Adding a page

1. Add the route under `src/app`, start with `<PageHeader>`.
2. Read data through `src/lib/content` (never import `src/data` directly in a page).
3. Compose with `Container`, `SectionHeading`, `Eyebrow`, `ButtonLink`.
4. Add the route to `src/app/sitemap.ts` and, if it belongs in navigation, to `src/data/navigation.ts`.
5. Metadata via `buildMetadata({ title, description, path })`.
