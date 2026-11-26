# Backend and database phase — plan

The demo is deliberately frontend-only. This document records how the backend will be added **without rewriting the frontend**, which is the architectural promise made to the college.

## 1. What is already in place

| Concern | Demo implementation | Backend phase |
|---|---|---|
| Content reads | `src/lib/content/*` returning static typed arrays | Same functions query Supabase |
| Domain models | `src/types/content.ts` (`Course`, `Department`, `FacultyMember`, `NewsItem`, `EventItem`, `Notice`, `PlacementRecord`, `IQACMember`, `AdmissionEnquiry`) | Unchanged |
| Search | Derived index in `src/lib/search-index.ts` | Optional: Postgres full-text search endpoint |
| Enquiry form | Local validation + simulated success | `POST /api/enquiries` + email notification |
| Images | Local files in `public/images` | Supabase Storage or CDN, same `ImageAsset` shape |
| Auth | None | Supabase Auth for the college office |
| Admin | None | `/admin` section, role-based |

Because every page consumes the async accessors, the swap is confined to `src/lib/content/index.ts` and a new API route.

## 2. Target schema (conceptual)

- `programmes` — id, slug, name, short_name, level, department_id, duration_years, intake, eligibility, overview, learning_areas[], career_paths[], affiliation, is_published
- `departments` — id, slug, name, short_name, hod_faculty_id, introduction, focus_areas[], facilities[], activities[]
- `faculty` — id, slug, name, honorific, designation, department_id, qualification, photo_url, profile_url, is_teaching, sort_order
- `news` — id, slug, title, category, published_at, excerpt, body, image_url, source_url, status
- `events` — id, slug, title, starts_at, category, description, location
- `notices` — id, title, category, href, document_id, published_at, expires_at, pinned
- `placements` — id, academic_year, student_name, programme_id, employer, document_url, consent_given
- `documents` — id, title, type (NAAC/AQAR/policy), file_url, academic_year, is_public
- `enquiries` — id, full_name, email, phone, programme_interest, message, source_page, created_at, status (new/contacted/closed), consent_given
- `pages` (optional) — editable copy blocks for About/Vision/Mission

Rules: row-level security on; public read only for `is_published` rows; enquiries write-only for anonymous, readable by office roles only.

## 3. Implementation order

1. **Supabase project + environment** — `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (server only). Never expose the service role key to the client.
2. **Schema + seed** — migrate the exact content from `src/data/*` so the site renders identically before any new content is added.
3. **Access layer** — replace each accessor body with a typed query; keep names and return types. Add `unstable_cache`/`revalidate` tags per content type.
4. **Enquiries API** — server-side validation (shared with the client via a common schema), honeypot + rate limit, email to the office, record in `enquiries`. The form already models the payload and the pending/success states.
5. **Admin** — authenticated `/admin` with forms for notices, news, events, placements and faculty. Draft → review → publish. Optimistic concurrency via `updated_at`.
6. **Documents** — upload NAAC/AQAR/policy PDFs to storage, serve signed or public URLs depending on classification.
7. **Search** — move the index to a Postgres view; keep the client dialog, swap the data source.
8. **Observability** — error tracking, uptime check, Vercel analytics (privacy-friendly).

## 4. Non-negotiables carried from the demo

- Do not publish placement percentages until the college supplies verified data.
- Faculty ranks and photographs need written confirmation.
- Admission dates must come from the current year's official notification.
- Personal mobile numbers from committee tables stay out unless the college explicitly approves publication.
- The official live site remains untouched until the college signs off and DNS is changed deliberately.

## 5. Migration checklist

- [ ] Principal/management approval of the visual concept
- [ ] Content sign-off (vision, mission, messages, faculty designations)
- [ ] Professional photography session
- [ ] Domain and hosting decision (`gfcct.in` vs `www` vs subdomain preview)
- [ ] Supabase project, schema, RLS policies
- [ ] Enquiry routing and response ownership
- [ ] Redirect map from existing WordPress URLs (partially in `next.config.ts`)
- [ ] Analytics and consent policy
- [ ] Accessibility audit with a screen reader
- [ ] Lighthouse run on the deployed preview
- [ ] Launch plan with rollback
