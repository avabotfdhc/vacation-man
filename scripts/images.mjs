// Image guardrail. Runs before every build (npm "prebuild") and in `npm test`.
//
//   node scripts/images.mjs            optimize + check (default; used by prebuild)
//   node scripts/images.mjs --check    check only, never writes (CI)
//
// Optimize: every photo in src/assets/photos and raster in public/ is resized to at most 2400px on the
// long edge, re-encoded (mozjpeg JPEG / palette PNG) and stripped of EXIF/GPS metadata. Share images
// (1200x630, < 300 KB) are generated in public/og/ for every landscape photo.
// Check (fails the build): any image over 500 KB, any photo not registered in src/content/photos.ts
// with alt text and credit/source/license, OG images that are not 1200x630 or are over 300 KB, raw
// <img> tags or direct next/image imports outside the shared <SiteImage> wrapper, <SiteImage>
// without an alt prop, and photo captions/credits that link to other sites.
import { readdir, readFile, stat, writeFile, mkdir } from "node:fs/promises";
import { join, extname, basename, relative } from "node:path";
import sharp from "sharp";

const ROOT = new URL("..", import.meta.url).pathname;
const CHECK_ONLY = process.argv.includes("--check");
const MAX_BYTES = 500 * 1024;
const MAX_EDGE = 2400;
const OG_MAX = 300 * 1024;
const errors = [];
const rel = (p) => relative(ROOT, p);

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true }).catch(() => [])) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}
const isRaster = (p) => [".jpg", ".jpeg", ".png", ".webp", ".avif"].includes(extname(p).toLowerCase());

async function optimize(file) {
  const img = sharp(file, { failOn: "none" });
  const meta = await img.metadata();
  const hasMeta = Boolean(meta.exif || meta.xmp || meta.iptc);
  const tooBig = Math.max(meta.width ?? 0, meta.height ?? 0) > MAX_EDGE;
  const size = (await stat(file)).size;
  if (!hasMeta && !tooBig && size <= MAX_BYTES) return;
  const ext = extname(file).toLowerCase();
  let pipe = sharp(file, { failOn: "none" }).rotate().resize({ width: MAX_EDGE, height: MAX_EDGE, fit: "inside", withoutEnlargement: true });
  // sharp drops EXIF/XMP/IPTC (incl. GPS) unless withMetadata() is called.
  let quality = 80;
  let buf;
  for (;;) {
    if (ext === ".png") buf = await pipe.clone().png({ palette: true, quality, effort: 9, compressionLevel: 9 }).toBuffer();
    else if (ext === ".webp") buf = await pipe.clone().webp({ quality }).toBuffer();
    else buf = await pipe.clone().jpeg({ quality, mozjpeg: true, progressive: true }).toBuffer();
    if (buf.length <= MAX_BYTES || quality <= 60) break;
    quality -= 5;
  }
  await writeFile(file, buf);
  console.log(`optimized ${rel(file)}: ${(size / 1024).toFixed(0)} KB -> ${(buf.length / 1024).toFixed(0)} KB (q${quality})`);
}

// --- 1. collect files (photos are kept as static imports so next/image adds blur placeholders)
const photoDir = join(ROOT, "src/assets/photos");
const publicFiles = (await walk(join(ROOT, "public"))).filter(isRaster);
const photoFiles = (await walk(photoDir)).filter(isRaster);

// --- 2. optimize sources
if (!CHECK_ONLY) for (const f of [...photoFiles, ...publicFiles.filter((p) => !p.includes("/og/"))]) await optimize(f);

// --- 3. registry metadata: every photo file must be registered with alt + credit
const registry = await readFile(join(ROOT, "src/content/photos.ts"), "utf8");
const entries = [...registry.matchAll(/\{\s*id: "([^"]+)",([\s\S]*?)\n  \},/g)].map((m) => ({ id: m[1], body: m[2] }));
for (const f of photoFiles) {
  const id = basename(f, extname(f));
  const e = entries.find((x) => x.id === id);
  if (!e) {
    errors.push(`${rel(f)} is not registered in src/content/photos.ts`);
    continue;
  }
  for (const field of ["alt", "caption", "place", "credit", "source", "license"]) {
    const m = e.body.match(new RegExp(`\\n\\s*${field}: ([^\\n]+)`));
    if (!m || /^""|^\{ name: "",/.test(m[1].trim())) errors.push(`photo "${id}" is missing ${field}`);
  }
  const alt = e.body.match(/\n\s*alt: "([^"]*)"/)?.[1] ?? "";
  if (alt.length < 15) errors.push(`photo "${id}" needs a descriptive alt (got "${alt}")`);
}
for (const e of entries) {
  const m = e.body.match(/src: (\w+)/);
  if (m && !photoFiles.some((f) => basename(f, extname(f)) === e.id)) errors.push(`photo "${e.id}" is registered but has no file`);
}

// --- 4. share images: 1200x630 JPEG under 300 KB for every landscape photo
const ogDir = join(ROOT, "public/og");
if (!CHECK_ONLY) {
  await mkdir(ogDir, { recursive: true });
  for (const f of photoFiles) {
    const out = join(ogDir, `${basename(f, extname(f))}.jpg`);
    const exists = await stat(out).catch(() => null);
    if (exists && exists.mtimeMs >= (await stat(f)).mtimeMs) continue;
    const m = await sharp(f).metadata();
    if ((m.width ?? 0) < (m.height ?? 0)) continue; // portrait photos aren't used as share images
    let q = 78;
    let buf;
    do {
      buf = await sharp(f).resize(1200, 630, { fit: "cover", position: "attention" }).jpeg({ quality: q, mozjpeg: true }).toBuffer();
      q -= 6;
    } while (buf.length > OG_MAX && q > 50);
    await writeFile(out, buf);
  }
}
for (const f of [...(await walk(ogDir)).filter(isRaster), ...(await walk(join(ROOT, "src/app"))).filter((p) => /(opengraph|twitter)-image\.(jpg|png)$/.test(p))]) {
  const m = await sharp(f).metadata();
  if (m.width !== 1200 || m.height !== 630) errors.push(`${rel(f)} must be 1200x630 (is ${m.width}x${m.height})`);
  if ((await stat(f)).size > OG_MAX) errors.push(`${rel(f)} is over 300 KB`);
}

// --- 5. size limit on everything
for (const f of [...photoFiles, ...(await walk(join(ROOT, "public"))).filter(isRaster)]) {
  const s = (await stat(f)).size;
  if (s > MAX_BYTES) errors.push(`${rel(f)} is ${(s / 1024).toFixed(0)} KB (limit 500 KB)`);
}

// --- 6. markup rules
const IMAGE_RESPONSE_FILES = /(opengraph-image|twitter-image|apple-icon|icon)\.tsx$|logo-512\.png\/route\.tsx$/;
for (const f of (await walk(join(ROOT, "src"))).filter((p) => p.endsWith(".tsx"))) {
  const src = await readFile(f, "utf8");
  const r = rel(f);
  if (!IMAGE_RESPONSE_FILES.test(f) && /<img[\s>]/.test(src)) errors.push(`${r}: raw <img> tag; use <SiteImage> from @/components/SiteImage`);
  if (!r.endsWith("components/SiteImage.tsx") && /from "next\/image"/.test(src) && !/import type/.test(src.match(/.*from "next\/image".*/)?.[0] ?? ""))
    errors.push(`${r}: imports next/image directly; use <SiteImage>`);
  for (const m of src.matchAll(/<SiteImage\b([\s\S]*?)\/>/g)) if (!/\balt=/.test(m[1])) errors.push(`${r}: <SiteImage> without alt`);
  // Photo credits are plain text: no links out of image captions or the credits page.
  for (const m of src.matchAll(/<figcaption\b[\s\S]*?<\/figcaption>/g))
    if (/<a\s[^>]*href=\{?["'`]?(https?:|\{(?:cur|hero|heroPhoto|p|photo|img)\.)/.test(m[0]) || /href=\{[^}]*\.(credit|source|license)\.url\}/.test(m[0]))
      errors.push(`${r}: photo caption links to another site; keep credits as plain text`);
  if (/href=\{[^}]*\.(credit|source)\.url\}/.test(src)) errors.push(`${r}: links to a photographer/source URL; keep credits as plain text`);
}

if (errors.length) {
  console.error(`\nImage check failed (${errors.length}):\n - ${errors.join("\n - ")}\n`);
  process.exit(1);
}
console.log(`Image check passed: ${photoFiles.length} photos, ${publicFiles.length} public images.`);
