// Post-build: inline public/styles.css into index.html (removes the render-blocking request)
import { readFileSync, writeFileSync } from "node:fs";
const dir = ".output/public/";
const css = readFileSync(dir + "styles.css", "utf8");
let h = readFileSync(dir + "index.html", "utf8");
const re = /<link[^>]*rel="stylesheet"[^>]*href="\/styles\.css"[^>]*>/;
if (!re.test(h)) throw new Error("stylesheet link not found");
h = h.replace(re, () => "<style>" + css + "</style>");
writeFileSync(dir + "index.html", h);
console.log("inlined", css.length, "bytes of CSS");
