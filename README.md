# G Pullaiah University Website

Clean, simple, flat institutional website styled after **Aditya University** (`#0B5299` brand blue, `#0B233B` deep navy, `#BE9337` gold, `#CF6C38` terracotta, `#F8F8F8` clean light surface).

## Quick Start

```bash
npm install
npm run dev
```

## Easy Editing (Only 2 Data Files!)

- **`src/data/siteData.ts`** — Edit ALL text, address, phone, email, stats, departments, programs, social URLs (LinkedIn, YouTube, Instagram, WhatsApp), news, and leadership here.
- **`src/data/imageAssets.ts`** — Image path registry. Replace files directly inside `public/images/` using the exact same filenames — zero code edits needed!
- **`src/app/globals.css`** — All colors and typography tokens in one place.

## Floating Social Buttons

LinkedIn, YouTube, Instagram, and WhatsApp are rendered strictly as compact floating buttons on the bottom-right side (plus the vertical gold **Apply Now** tab on the right edge) — zero bulky social feed sections.

## Pages (10 clean routes)

- `/` — Clean split hero, ticker, values & stats, dark Programs block, blue tabbed Why G Pullaiah section, Placements & Recruiters, Research, Facilities, News mosaic, Footer
- `/about` — About, Vision & Mission, Management & Accreditations
- `/programs` — UG/PG Departments explorer
- `/departments/[slug]` — Individual department page (all 10 branches)
- `/admissions` — Eligibility, exams & Enquiry form
- `/research` — Research stats, AICTE IDEA Lab, Makers Forge, NavIC/GNSS
- `/placements` — Placement placeholders, training & recruiter logo slots
- `/facilities` — Smart classrooms, Central/Digital library, Labs, Hostel, Bus routes, Clubs & Sports
- `/news` — Filterable news, events & updates
- `/contact` — Address, phone, email, Google Map & Enquiry form
