// Builds the site icons from the bear badge: src/app/favicon.ico (16/32/48), icon.png (512) and
// apple-icon.png (180). Crops to the round emblem so the bear is readable at tab size.
// Usage: node scripts/make-icons.mjs   (rerun if public/brand/logo-badge.png changes)
import sharp from "sharp";
import { writeFile } from "node:fs/promises";

const SRC = new URL("../public/brand/logo-badge.png", import.meta.url).pathname;
const APP = new URL("../src/app/", import.meta.url).pathname;
const meta = await sharp(SRC).metadata();
const k = (meta.width ?? 768) / 768; // crop box was chosen on the 768px badge
const L = Math.round(160 * k), T = Math.round(205 * k), S = Math.round(450 * k);
const mask = Buffer.from(`<svg width="${S}" height="${S}"><circle cx="${S / 2}" cy="${S / 2}" r="${S / 2}" fill="#fff"/></svg>`);
const round = await sharp(SRC).extract({ left: L, top: T, width: S, height: S }).composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
const emblem = await sharp({ create: { width: S, height: S, channels: 4, background: "#ffffff" } }).composite([{ input: round }]).png().toBuffer();

const png = (n) => sharp(emblem).resize(n, n).ensureAlpha().png({ compressionLevel: 9, palette: false }).toBuffer(); // ICO entries must be RGBA
await writeFile(APP + "icon.png", await sharp(emblem).resize(512, 512).png({ palette: true, quality: 90, effort: 10, compressionLevel: 9 }).toBuffer());
await writeFile(APP + "apple-icon.png", await sharp(emblem).resize(180, 180).flatten({ background: "#ffffff" }).png().toBuffer());

// ICO container with embedded PNGs (supported by all current browsers).
const sizes = [16, 32, 48];
const imgs = await Promise.all(sizes.map(png));
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((n, i) => {
  const e = 6 + 16 * i;
  header.writeUInt8(n, e);
  header.writeUInt8(n, e + 1);
  header.writeUInt8(0, e + 2);
  header.writeUInt8(0, e + 3);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(imgs[i].length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += imgs[i].length;
});
await writeFile(APP + "favicon.ico", Buffer.concat([header, ...imgs]));
console.log("icons written");
