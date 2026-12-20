# Vacation Man LLC — thevacationman.com

Parent-company site for Vacation Man LLC (Vacation Rentals, Northern Michigan). Next.js 16 App Router + Tailwind v4 on Vercel; Supabase for the waitlist and contact forms. Property site: cabinsonthegreen.com. Cabins are supplied by Factory Direct Homes Center (recommended home dealer; not affiliated with Vacation Man LLC).

## Edit content
| What | File |
|---|---|
| Business facts, email, phone, Supabase key, Search Console code | `src/config/site.ts` |
| FAQ text | `src/lib/content.ts` |
| Pages | `src/app/*/page.tsx` |

## Logo
Placeholder "Bear Cabin" emblem (original SVG). To swap in final art, paste the new SVG into `src/lib/logo-svg.ts`. The SVG at `/brand/logo.svg`, the 512px PNG logo (`/logo-512.png`), the Apple icon and the share images are all generated from it.

## Forms → Supabase (project bkumzzxgwacrayjynqmv)
- `/api/waitlist` → `vm_subscribers`; `/api/contact` → `vm_inquiries` (`kind` = `contact`; the old `list_property` rows stay in the table).
- Tables are INSERT-only for the public key (RLS). Read them in the Supabase dashboard. Schema: `supabase/migrations/0001_vm_init.sql`.

## Domains
thevacationman.com is primary. www.thevacationman.com, vacationmanllc.com and www.vacationmanllc.com 308-redirect to it (Vercel domain settings; `next.config.ts` has a fallback).

## SEO
Organization (Vacation Man LLC) with `subOrganization`/`brand` → Cabins on the Green, LodgingBusiness for the cabins, WebSite, FAQPage, BreadcrumbList. `sitemap.xml`, `robots.txt`, `llms.txt`, canonicals, OG images.

## Develop
```bash
npm install && npm run dev
```

## Images: how to add a photo

Image optimization is automatic and enforced. `npm run build` runs `scripts/images.mjs` first (the
`prebuild` step) and the build **fails** if a rule is broken. `npm test` runs the same check without
changing any files.

1. **Use only free, real photos of the named Michigan place.** Unsplash (Unsplash License), or
   Wikimedia Commons / Pexels with CC0, CC BY or CC BY-SA. No AI scenery. Cabin images must be
   labeled as renderings.
2. **Save the file** as `src/assets/photos/<id>.jpg`, where `<id>` is a short kebab-case name
   (e.g. `higgins-lake-birch`). Any size is fine: the script resizes it to a 2400px long edge at most,
   strips EXIF/GPS metadata, re-encodes it and keeps it under 500 KB.
3. **Register it** in `src/content/photos.ts`: import it at the top, then add an entry with `alt` (a
   real description, 15+ characters), `caption`, `place` (the real location), `category`,
   `credit` (photographer + profile URL), `source` (page URL) and `license`. The build fails for
   photos that aren't registered or are missing any of these.
4. **Show it** with `<SiteImage>` from `@/components/SiteImage`, never `<img>` or `next/image`
   directly (the build fails on both). Pick the `layout` that matches where it appears: `hero`,
   `feature`, `grid`, `card`, `inline`, `lightbox` or `fixed`. That sets `sizes` so phones get small
   files. Give it `fill` inside a sized box (aspect-ratio or fixed height) or `width`/`height`.
   Add `priority` only to the one large image at the top of a page; everything else lazy-loads.
5. **Share images**: the script also writes a 1200×630 JPEG under 300 KB to `public/og/<id>.jpg` for
   every landscape photo; blog posts use their hero photo's one automatically.

next/image serves AVIF/WebP at the right width, with a blur placeholder from the static import, and
caches optimized files for 31 days.
