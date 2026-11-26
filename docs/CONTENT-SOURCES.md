# Content sources and verification

Every institutional fact in this demo is traced to a public page on `gfcct.in`. Items that could not be verified are either omitted or labelled as indicative in the interface.

Last content review: 27 November 2026.

## 1. Institution

| Fact | Value used | Source |
|---|---|---|
| Legal name | Shri Shivparvati Sarvajanik Vikas Trust's Greenfingers College of Computer and Technology, Akluj | Homepage title and footer |
| Founded | 2 July 2007 | Principal's message page |
| Trust | Shri Shivparvati Sarvajanik Vikas Trust | Homepage / About Trust |
| Affiliation | Punyashlok Ahilyadevi Holkar Solapur University, Solapur | Homepage strap line |
| Accreditation | NAAC Accredited — B Grade | Homepage strap line |
| Certification | ISO 21001:2018 | Homepage strap line |
| Approval | AICTE | Homepage strap line |
| DTE code | 16227 | Homepage strap line |
| Address | Shivratna Knowledge City, Shivamrut Road, Yashwantnagar 413118 | Homepage footer |
| Phone | 02185-223225 | Homepage footer |
| Email | gfc_akluj@yahoo.com | Homepage footer |

Source pages:
<https://gfcct.in/> · <https://gfcct.in/principal-message/> · <https://gfcct.in/elementor-531/>

## 2. Programmes

| Programme | Duration | Intake | Eligibility | Source |
|---|---|---|---|---|
| BCA | 3 years (I–III) | 120 | Any 12th pass — Arts, Commerce, Science, MCVC | <https://gfcct.in/bca-programme/> |
| B.Sc. (ECS) | 3 years (I–III) | 160 | 12th pass — Science stream | <https://gfcct.in/bsc-ecs-programme/> |
| M.Sc. (CS) | 2 years (I–II) | 20 | BCA / B.Sc. (ECS) completed | <https://gfcct.in/msc-cs-programme/> |

Learning areas and departmental focus are paraphrased from each department's profile page (BCA, B.Sc. ECS, M.Sc. CS). Career paths are generic graduate destinations, not placement claims.

Reservation percentages (SC 13%, ST 7%, VJ/DT 3%, NT-1 2.5%, NT-2 3.5%, NT-3 2%, OBC 19%, EWS 10%, SBC 2%) are taken from the admission policy page: <https://gfcct.in/admission-policy/>.

## 3. Faculty

All 36 teaching faculty names, honorifics and departments come from <https://gfcct.in/teaching-faculty/>. The non-teaching staff table comes from <https://gfcct.in/non-teaching-faculties/>.

**Not published by the college, therefore not shown:** academic ranks, qualifications beyond HOD profiles, photographs, individual profile pages (the official "See Profile" links point to Vidwan entries, which are linked only for the Principal).

Faculty designations in this demo are limited to:

- Principal — Prof. Dr. Subhash Shinde, from the Principal's message page.
- Head of Department — Kshirsagar (Computer Application), Salunkhe (Entire Computer Science), Pisal (Computer Science), from department profile pages.
- Faculty — everyone else.

> The IQAC page lists "Prof. Dr. Mahesh B. Dhembare — In-Charge Principal". The two pages appear to reflect different points in time. The demo follows the Principal's message page and flags the discrepancy here for the college to confirm.

## 4. IQAC

Composition reproduced from <https://gfcct.in/iqac-committee/> (17 members, roles as printed).

## 5. Placements

Year-wise lists link to the PDFs published by the college (2018-19 … 2022-23). Extracted from <https://gfcct.in/placements/>.

**No percentages, packages or recruiter logos are shown** — the college does not publish them on the site, and the demo must not invent them.

## 6. News and events

Four dated posts from the public archive:

| Title | Date | Source |
|---|---|---|
| Yoga Day celebration | 24 Jul 2023 | <https://gfcct.in/yoga-day-celebration/> |
| NSS special camp | 24 Jul 2023 | <https://gfcct.in/nss-special-camp/> |
| G20 theme | 14 Sep 2023 | <https://gfcct.in/g20-theme/> |
| Sports | 5 Oct 2023 | <https://gfcct.in/sports/> |

Notices reproduce the "Important Notices" block on the homepage. Dates are not published there, so none are displayed.

## 7. Not used on purpose

- University topper pages and 2025-26 pages: empty on the live site.
- "Distance education", "E-resource library" and similar pages: linked only where relevant.
- Any award, ranking, approval or grade not printed on the college site.
- Personal mobile numbers from the admission committee table (privacy).
- Social media handles (not confirmed).

## 8. Photography

The demo uses real photographs from the college media library (`gfcct.in/wp-content/uploads/…`), colour-graded and cropped to remove GPS/NoteCam overlays:

| Output | Original | Issue |
|---|---|---|
| `public/images/campus-hero.jpg` | `2023/10/Picture…` lecture hall | Interior, camera stamp removed |
| `public/images/campus-exterior.jpg` | `WhatsApp-Image-2023-10-05-at-12.10.29-PM.jpeg` | Group in front of building |
| `public/images/life-library.jpg` | `2023/10/lib1.jpg` | 783×455 original |
| `public/images/life-sports.jpg` | sports ground photo | Event photography |
| `public/images/life-cultural.jpg` | cultural programme photo | Event photography |
| `public/images/life-nss.jpg` | NSS community photo | Event photography |
| `public/images/principal.jpg` | `2023/09/principal.jpeg` | 300×300 original |

### Replacement specification for the photo shoot

1. **Hero** — exterior of the college building, morning or late-afternoon light, landscape 4:5 crop safe area, minimum 2000×2500 px. Replace `campus-hero.jpg`, keep the filename so no code changes are needed.
2. **Campus banner** — wide 21:9 view of Shivratna Knowledge City, minimum 2400×1030.
3. **Student life** — four 4:5 images: library reading room, sports ground, cultural performance, NSS activity, minimum 1200×1500 each.
4. **Principal and HODs** — neutral background, 4:5 portrait, minimum 1200×1500.

All images are served through `next/image` and are automatically resized and converted to WebP.
