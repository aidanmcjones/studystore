// Binder hero (binder_hero.py + assets/js/binder.js) on home, /binder and thanks: one primary Download button per page,
// the video source is injected by JS only (none in static HTML), reduced motion / Save-Data / narrow screens get the
// poster, and the device routing picks the right target. Runs binder.js in a minimal fake browser. Run after build.py.
import { readFileSync } from "node:fs";
import vm from "node:vm";

const rd = (f) => readFileSync(new URL("../" + f, import.meta.url), "utf8");
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error("FAIL", m); } };
const q = JSON.parse(rd("site.json")).qbank;

for (const [f, video] of [["index.html", true], ["binder.html", true], ["thanks.html", false]]) {
  const h = rd(f);
  ok((h.match(/<section class="binderhero"/g) || []).length === 1, f + ": one Binder hero");
  ok((h.match(/data-binder-dl/g) || []).length === 1, f + ": exactly one primary Download button");
  ok(h.includes(`data-mac="${q.download_latest.mac}"`) && h.includes(`data-win="${q.download_latest.win}"`), f + ": button carries both installer URLs");
  ok(/<a class="btn bh-dl" href="[^"]*binder(\.html)?#download"/.test(h), f + ": no-JS fallback is binder.html#download");
  ok(h.includes(`${q.trial_days} days free, then ${q.monthly.price} or ${q.price}`), f + ": trial line from site.json");
  ok(/<script src="[^"]*assets\/js\/binder\.js\?v=[0-9a-f]+" defer>/.test(h), f + ": binder.js loaded and versioned");
  const vids = h.match(/<video[\s\S]*?<\/video>/g) || [];
  ok(vids.length === (video ? 1 : 0), f + (video ? ": one hero video" : ": no video (poster image only)"));
  for (const v of vids) {
    ok(!/<source/.test(v), f + ": no <source> in static HTML (binder.js injects it)");
    ok(!/\ssrc=/.test(v), f + ": no src on the video element");
    ok(/data-src="[^"]*\.webm\?v=[0-9a-f]+"/.test(v) && /data-src-720="[^"]*-720\.webm\?v=[0-9a-f]+"/.test(v), f + ": versioned WebM data-src");
    ok(/poster="[^"]*binder-hero-poster\.webp\?v=/.test(v), f + ": poster");
    ok(/\bmuted\b/.test(v) && /\bplaysinline\b/.test(v) && /\bloop\b/.test(v), f + ": muted, inline, looping");
  }
  if (f === "index.html") ok(/href="[^"]*binder(\.html)?#phone"/.test(h), f + ": link to the phone steps");
  else ok(/class="bh-qr"[^>]*role="img"/.test(h) && /<path fill="#0d1512" d="M/.test(h), f + ": phone QR code inline");
}

const home = rd("index.html");
ok(home.indexOf('<section class="binderhero"') < home.indexOf('<section class="hero offerhero" id="top">'), "home: Binder hero above the offer hero");
ok(/^<section class="hero offerhero"/m.test(home.slice(home.indexOf("<section class=\"hero"))), "home: first section.hero is still the offer hero (site.js scroll scene)");
ok(!/<section class="[^"]*\bhero\b[^"]*"[^>]*id="binder"/.test(home), "home: Binder hero has no .hero class");
ok(!/bindersec/.test(home), "home: old mid-page band removed");
ok((home.match(/<h1[\s>]/g) || []).length === 1, "home: one h1 (Binder hero uses h2)");
const bp = rd("binder.html");
ok(/id="download"/.test(bp) && bp.includes(`href="${q.download_latest.mac}"`) && bp.includes(`href="${q.download_latest.win}"`), "/binder: #download lists both installers");
ok(/<aside class="buybox" id="buy">[\s\S]*buy\.polar\.sh[\s\S]*buy\.polar\.sh/.test(bp), "/binder: trial checkout buttons kept in #buy");
ok(/<section class="binderphone" id="phone">/.test(bp), "/binder: phone block");
ok((bp.match(/<h1[\s>]/g) || []).length === 1, "/binder: one h1");
ok(/<div id="qbank-thanks" hidden>\s*<section class="binderhero"/.test(rd("thanks.html")), "thanks: Binder hero at top level inside #qbank-thanks");

const th = rd("thanks.html");
ok(/id="download"/.test(th) && th.includes(`href="${q.download_latest.mac}"`) && th.includes(`href="${q.download_latest.win}"`), "thanks: plain list of both download links");
ok(/clamp\(Math\.max\(0, y - heroEl\.offsetTop\) \/ \(heroEl\.offsetHeight/.test(rd("assets/js/site.js")), "site.js: scroll scene measured from the offer hero's own top");
const css = rd("assets/style.css");
ok(/@media \(prefers-reduced-motion:reduce\)\{\.binderhero/.test(css), "style.css: reduced-motion rule for the Binder hero");

// binder.js pure functions
const js = rd("assets/js/binder.js");
ok(/prefers-reduced-motion: reduce/.test(js) && /saveData/.test(js), "binder.js checks reduced motion and Save-Data");
const win = { __ssBinderTest: true };
const ctx = { window: win, document: {} };
vm.createContext(ctx);
vm.runInContext(js, ctx);
const { detect, videoChoice } = win.ssBinder;
const UA = {
  win: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36",
  mac: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Safari/605.1.15",
  iphone: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1",
  android: "Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36",
  linux: "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36",
};
ok(detect(UA.win, "Win32", 0) === "win", "detect: Windows");
ok(detect(UA.mac, "MacIntel", 0) === "mac", "detect: Mac");
ok(detect(UA.mac, "MacIntel", 5) === "ipad", "detect: iPad with a Mac UA and touch");
ok(detect(UA.iphone, "iPhone", 5) === "iphone", "detect: iPhone");
ok(detect(UA.android, "Linux armv8l", 5) === "android", "detect: Android");
ok(detect(UA.linux, "Linux x86_64", 0) === null, "detect: Linux keeps the no-JS link");
ok(videoChoice(1920, true, false) === "", "video: none under reduced motion");
ok(videoChoice(1920, false, true) === "", "video: none on Save-Data");
ok(videoChoice(699, false, false) === "", "video: none below 700px (poster only)");
ok(videoChoice(900, false, false) === "720", "video: 720 variant from 700 to 1199px");
ok(videoChoice(1440, false, false) === "full", "video: full size from 1200px");

console.log(`binder_hero_test: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
