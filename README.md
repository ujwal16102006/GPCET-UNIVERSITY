# G Pullaiah University Website

Institutional Next.js 15 website for **G Pullaiah University, Kurnool** (15.68-acre campus, launching academic year **2027–28**).

## Quick Start

```bash
npm install
npm run dev
```

Production build & run:

```bash
npm run lint
npm run build
npx next start -p 3017
```

## Project Structure

```text
GPCET/
├── public/
│   ├── images/
│   │   ├── branding/          # favicon.png, logo-mark.png
│   │   ├── hero/              # campus-2.jpg
│   │   ├── organizations/     # 7 logos (AICTE, UGC, NAAC, NBA, NIRF, IEEE, IDEA Lab)
│   │   ├── placements/        # placement-cell, robotics-lab, automation-lab, library-study
│   │   ├── schools/           # engineering, computing, business, sciences
│   │   └── testimonials/      # student-1, student-2, student-3
│   └── videos/
│       └── hero-campus.mp4    # Upright 1280×720 campus drone video
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts
│   │   ├── about/page.tsx
│   │   ├── admissions/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── departments/[slug]/page.tsx
│   │   ├── facilities/page.tsx
│   │   ├── placements/page.tsx
│   │   ├── programs/page.tsx
│   │   ├── research/page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── common/            # BrandImage, BrandWaveEmblem, FloatingActions, PageBanner, ScrollProgress, SmoothReveal
│   │   ├── forms/             # EnquiryForm
│   │   ├── home/              # AssociatedOrganizations, HeroCampusVideo, HomeSections, TestimonialsSection
│   │   ├── layout/            # SiteFooter, SiteHeader
│   │   └── navigation/        # SearchModal
│   ├── data/
│   │   ├── imageAssets.ts     # Centralized active image map
│   │   └── siteData.ts        # Site text, stats, 2027–28 programmes & org logos
│   └── lib/
│       └── utils.ts           # Email & phone validation helpers
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
└── tsconfig.json
```

## 2027–28 Programme Catalog (`src/data/siteData.ts`)

- **UG:** 20 programmes · **2,700** intake seats (16 B.Tech, 2 B.Sc., 1 BCA, 1 BBA)
- **PG:** 16 programmes · **414** intake seats (9 M.Tech, 2 M.Sc., 2 M.A., 1 MCA, 2 MBA)
- **Ph.D.:** 15 doctoral areas · **180** overall University intake (3 years)
- **Total:** **51** programmes/areas · **3,294** total intake seats

## Editing Guide

- **`src/data/siteData.ts`** — Update text, stats, ticker items, associated organization logos, and programmes.
- **`src/data/imageAssets.ts`** — Active image path registry matching `public/images/`.
- **`src/app/globals.css`** — Color tokens, typography, and layout utilities.
