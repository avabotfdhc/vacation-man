# Vacation Man LLC — thevacationman.com

Parent-company site for Vacation Man LLC (Vacation Rentals, Northern Michigan). Next.js 16 App Router + Tailwind v4 on Vercel; Supabase for the waitlist and contact forms. Sister site: cabinsonthegreen.com.

## Edit content
| What | File |
|---|---|
| Business facts, email, phone, Supabase key, Search Console code | `src/config/site.ts` |
| FAQ text | `src/lib/content.ts` |
| Pages | `src/app/*/page.tsx` |

## Logo
Placeholder "Bear Cabin" emblem (original SVG). To swap in final art, replace `public/brand/logo.svg` and `src/app/icon.svg`, and export `public/brand/logo-512.png` (512×512) and `src/app/apple-icon.png` (180×180). `src/app/opengraph-image.png` / `twitter-image.png` (1200×630) are the share images.

## Forms → Supabase (project bkumzzxgwacrayjynqmv)
- `/api/waitlist` → `vm_subscribers`; `/api/contact` → `vm_inquiries` (`kind` = `contact` or `list_property`).
- Tables are INSERT-only for the public key (RLS). Read them in the Supabase dashboard. Schema: `supabase/migrations/0001_vm_init.sql`.

## Domains
thevacationman.com is primary. www.thevacationman.com, vacationmanllc.com and www.vacationmanllc.com 308-redirect to it (Vercel domain settings; `next.config.ts` has a fallback).

## SEO
Organization (Vacation Man LLC) with `subOrganization`/`brand` → Cabins on the Green, LodgingBusiness for the cabins, WebSite, FAQPage, BreadcrumbList. `sitemap.xml`, `robots.txt`, `llms.txt`, canonicals, OG images.

## Develop
```bash
npm install && npm run dev
```
