// Usage: node scripts/set-domain.mjs https://your-real-domain.com
// Replaces the placeholder domain in the page, sitemap, robots and llms files.
import { readFileSync, writeFileSync } from "node:fs";
const OLD = "https://athar-perfume.example";
const raw = process.argv[2];
if (!raw || !/^https:\/\/[^/\s]+$/.test(raw.replace(/\/$/, ""))) {
  console.error("Give the full origin, e.g. https://athar.example.com");
  process.exit(1);
}
const NEW = raw.replace(/\/$/, "");
let total = 0;
for (const f of ["pages/index.vue", "public/robots.txt", "public/sitemap.xml", "public/llms.txt", "public/llms-full.txt"]) {
  const s = readFileSync(f, "utf8");
  const n = s.split(OLD).length - 1;
  total += n;
  writeFileSync(f, s.split(OLD).join(NEW));
  console.log(f, n);
}
console.log("replaced", total, "->", NEW);
