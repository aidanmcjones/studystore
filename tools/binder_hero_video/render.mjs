// Render scene.html to PNG frames with headless Chromium, then encode with build.sh.
// Usage: PLAYWRIGHT_CORE=/path/to/node_modules/playwright-core CHROME=/path/to/chrome-headless-shell \
//        node render.mjs <out_dir> [width=1920] [first=0] [last=287]
import { createRequire } from "node:module";
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || "playwright-core");
const [out, width = "1920", first = "0", last = "287"] = process.argv.slice(2);
if (!out) { console.error("usage: node render.mjs <out_dir> [width] [first] [last]"); process.exit(2); }
mkdirSync(out, { recursive: true });
const w = +width, h = Math.round(w * 9 / 16);
const here = path.dirname(fileURLToPath(import.meta.url));
const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME || undefined });
const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(path.join(here, "scene.html")).href + `?w=${w}`);
for (let i = +first; i <= +last; i++) {
  const b64 = await page.evaluate(n => { window.renderFrame(n); return document.getElementById("c").toDataURL("image/png").split(",")[1]; }, i);
  writeFileSync(path.join(out, `f${String(i).padStart(4, "0")}.png`), Buffer.from(b64, "base64"));
}
await browser.close();
console.log(`rendered ${+last - +first + 1} frames at ${w}x${h} to ${out}`);
