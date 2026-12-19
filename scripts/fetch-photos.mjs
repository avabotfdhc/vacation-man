// Downloads the approved Unsplash photos listed in photo-research.json into src/assets/photos and
// regenerates the photo blocks in src/content/photos.ts. Usage: node scripts/fetch-photos.mjs
import { readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";

const list = JSON.parse(await readFile(new URL("../photo-research.json", import.meta.url), "utf8")).filter((p) => !p.skip);
const camel = (id) => "ph_" + id.replace(/[^a-z0-9]+/gi, "_");
const esc = (s) => JSON.stringify(s);

for (const p of list) {
  const out = new URL(`../src/assets/photos/${p.id}.jpg`, import.meta.url);
  if (existsSync(out)) continue;
  const w = p.orientation === "portrait" ? 1400 : 2000;
  const res = await fetch(`${p.imageBase}?w=${w}&q=78&fm=jpg&fit=max`);
  if (!res.ok || !String(res.headers.get("content-type")).startsWith("image/")) throw new Error(`download failed ${p.id} ${res.status}`);
  await writeFile(out, Buffer.from(await res.arrayBuffer()));
  console.log("saved", p.id);
}

const imports = list.map((p) => `import ${camel(p.id)} from "@/assets/photos/${p.id}.jpg";`).join("\n");
const data = `export const landscapes: Photo[] = [\n${list
  .map(
    (p) => `  {
    id: ${esc(p.id)},
    src: ${camel(p.id)},
    alt: ${esc(p.alt || p.caption)},
    caption: ${esc(p.caption)},
    place: ${esc(p.place)},
    category: ${esc(p.category)},
    credit: { name: ${esc(p.photographer)}, url: ${esc(p.photographerUrl)} },
    source: { name: "Unsplash", url: ${esc(p.pageUrl)} },
    license: UNSPLASH_LICENSE,${p.season ? `\n    season: ${esc(p.season)},` : ""}
  },`,
  )
  .join("\n")}\n];`;

const file = new URL("../src/content/photos.ts", import.meta.url);
let src = await readFile(file, "utf8");
src = src.replace(/\/\/ @photo-imports[^\n]*\n[\s\S]*?\/\/ @end-photo-imports/, `// @photo-imports (generated block: photos downloaded by scripts/fetch-photos.mjs)\n${imports}\n// @end-photo-imports`);
src = src.replace(/\/\/ @photo-data[^\n]*\n[\s\S]*?\/\/ @end-photo-data/, `// @photo-data (generated block)\n${data}\n// @end-photo-data`);
await writeFile(file, src);
console.log(`wrote ${list.length} photos`);
