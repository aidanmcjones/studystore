// The "Find your topic" index above the pack cards lists every sellable pack and bundle once, in category order, with
// the price from site.json. Run after `python3 build.py`: node tests/pack_finder_test.mjs
import { readFileSync } from "node:fs";
let pass = 0, fail = 0;
const ok = (c, n) => { if (c) pass++; else { fail++; console.log("FAIL:", n); } };
const root = new URL("../", import.meta.url);
const read = (p) => readFileSync(new URL(p, root), "utf8");
const site = JSON.parse(read("site.json"));
const packs = site.products.filter((p) => p.status === "available");
const sellable = [...packs, ...site.bundles.filter((b) => b.status === "available")];
for (const page of ["index.html", "products/index.html"]) {
  const html = read(page), at = html.indexOf('<nav class="packfinder"');
  ok(at > 0 && html.split('<nav class="packfinder"').length === 2, page + ": one finder");
  ok(at < html.indexOf('<div class="pgrid catalog"'), page + ": finder sits above the cards");
  const nav = html.slice(at, html.indexOf("</nav>", at));
  const rows = [...nav.matchAll(/<a href="[^"]*?([a-z0-9-]+)(?:\.html)?" data-track="cta"><span>(.*?)<\/span><b class="mono">(\$\d+)<\/b>/g)];
  ok(rows.length === sellable.length, `${page}: ${rows.length} rows for ${sellable.length} sellable items`);
  for (const s of sellable) {
    const hit = rows.filter((r) => r[1] === s.slug);
    ok(hit.length === 1, `${page}: ${s.slug} listed once`);
    ok(hit[0] && hit[0][3] === s.price, `${page}: ${s.slug} price is ${s.price}`);
  }
  for (const part of nav.split("<details>").slice(1)) {
    const d = part.split("</details>")[0];
    const codes = [...d.matchAll(/<i class="mono">(\d+)([A-Z])<\/i>/g)].map((m) => +m[1] * 100 + m[2].charCodeAt(0));
    ok(codes.length > 1 && codes.every((c, i) => !i || codes[i - 1] < c), page + ": packs are in category order");
    const n = +d.match(/>(\d+) packs from/)[1], from = +d.match(/packs from \$(\d+)/)[1];
    const prices = packs.filter((p) => d.includes(`/${p.slug}"`) || d.includes(`/${p.slug}.html"`)).map((p) => p.price_usd);
    ok(prices.length === n && Math.min(...prices) === from, page + ": section count and lowest price are right");
  }
}
console.log(`pack_finder: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
