# Trackdown Website

Next.js (App Router) + Tailwind CSS marketing site for Trackdown — GPS vehicle
trackers, dash-cams and fleet management software. Built against the PRD at
`../docs/website-prd.md`.

## Stack

- Next.js 16 (App Router, TypeScript, Turbopack)
- Tailwind CSS v4 — theme tokens in `src/app/globals.css`
- Fonts via `next/font/google`: Chakra Petch (display), Plus Jakarta Sans (body), IBM Plex Mono (data/labels)

## Getting started

```bash
npm install
cp .env.example .env        # fill in DATABASE_URL / AUTH_SECRET / ADMIN_EMAIL / ADMIN_PASSWORD
npx prisma migrate dev      # create the SQLite schema
npx prisma db seed          # create the admin login + import starter content
npm run dev                 # http://localhost:3000  (admin portal: /admin/login)
npm run build                # production build
npm run lint
```

## Structure

- `src/app/*` — one route per PRD page (products, solutions, AIS-140, pricing, etc.)
- `src/app/admin/*` — the admin portal (see below)
- `src/app/actions/*` — Server Actions: `auth.ts` (login), `blog.ts`, `products.ts`, `reviews.ts`, `news.ts` (CRUD), `upload.ts` (image upload)
- `src/app/api/admin/logout/route.ts` — logout Route Handler (deliberately not a Server Action — see comment in `src/components/admin/sign-out-button.tsx`)
- `src/components/*` — shared header/footer/hero/CTA/form components
- `src/components/admin/*` — admin-only form/UI components
- `src/lib/site.ts` — business details (phone, WhatsApp, address) and nav data — **placeholder values, replace with Trackdown's real details before launch**
- `src/lib/posts.ts` — original static blog content, now used only as `prisma/seed.ts`'s source data. Live content is in the database — edit it via `/admin/blog`, not this file.
- `src/lib/db.ts` — Prisma client (SQLite via `@prisma/adapter-better-sqlite3`, Prisma 7's driver-adapter model)
- `src/lib/session.ts` / `src/lib/dal.ts` — JWT session cookies (`jose`) and the `verifySession()` / `getCurrentAdmin()` data-access layer
- `src/proxy.ts` — route protection for `/admin/*` (Next.js 16 renamed `middleware.ts` → `proxy.ts`)
- `prisma/schema.prisma` — AdminUser, BlogPost, Product, Review, NewsItem models
- `prisma/seed.ts` — creates the admin login from `ADMIN_EMAIL`/`ADMIN_PASSWORD` and imports starter blog posts + products
- `src/app/api/lead/route.ts` + `src/lib/mailer.ts` — lead-intake endpoint used by the Contact and Dealer forms. Validates, logs, and emails a notification via SMTP (see `.env.example`). Still worth **pointing at the real CRM API** once it exists (see PRD §9 "Lead delivery") instead of/alongside email.

## Admin portal

`/admin` is a self-serve CMS so Trackdown can publish content without a
developer. It's a separate, JWT-authenticated app area layered on the same
Next.js project (not shown in the public nav or sitemap; `robots: noindex`).

- **Login**: `/admin/login`, credentials from `ADMIN_EMAIL`/`ADMIN_PASSWORD`
  at seed time (change the password later with a new `prisma/seed.ts` run,
  or by editing the `AdminUser` row directly — there's no self-service
  "change password" UI yet).
- **Content types**: Blog posts (`/admin/blog`), Products (`/admin/products`,
  spans the GPS Tracker / Dash Cam / Fleet Software category pages),
  Reviews (`/admin/reviews`, feeds the homepage and Case Studies testimonial
  sections), News (`/admin/news`, has its own public `/news` index + detail
  pages).
- Every content type has a `published` toggle — unpublished/draft items
  never render on the public site but stay editable in the admin list.
  Blog and News also feed `sitemap.ts` automatically (published items only).
  Image uploads (cover images, product photos) go through
  `src/app/actions/upload.ts` to `public/uploads/` — see the deployment
  guide for why that directory needs persistent storage on the server.
- Sessions are stateless JWTs in an httpOnly cookie (`td_admin_session`,
  signed with `AUTH_SECRET`) — there's no server-side session store to
  clean up, but rotating `AUTH_SECRET` immediately logs everyone out.

## Known placeholders to replace before launch

- `src/lib/site.ts` — phone, WhatsApp, email, address
- `.env.production.local` (create on the server, gitignored) — DB path, `AUTH_SECRET`, admin login, and SMTP credentials; see `.env.example` and `docs/hostinger-deployment.md`
- Change the seeded admin password (`ADMIN_PASSWORD` in `.env.example`) before launch — it's a dev-only placeholder
- `src/app/privacy/page.tsx`, `src/app/terms/page.tsx` — draft legal copy, needs counsel review
- `src/app/case-studies/page.tsx` — real client case studies once available
- Google Business Profile map embed on `/contact` (currently a placeholder block)
