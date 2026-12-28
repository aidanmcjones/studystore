// Comparison guides (build_compare.py): sourced, dated, disclosed, arithmetic right. Run after `python3 build.py`:
//   node tests/compare_test.mjs
import { readFileSync } from "node:fs";
let pass = 0, fail = 0;
const ok = (c, n) => { if (c) pass++; else { fail++; console.log("FAIL:", n); } };
const root = new URL("../", import.meta.url);
const read = (p) => readFileSync(new URL(p, root), "utf8");
const data = JSON.parse(read("data/compare.json"));
const site = JSON.parse(read("site.json"));
const decks = read("compare/mcat-anki-decks-anking-miledown-pankow.html");
const cost = read("compare/mcat-prep-cost-courses-vs-diy.html");
const rows = (h) => [...h.matchAll(/<tr>(.*?)<\/tr>/gs)].map((m) => m[1]).filter((r) => r.includes("<td"));

for (const [name, h] of [["decks", decks], ["cost", cost]]) {
  ok(!/[\u2012-\u2015]/.test(h), name + ": no em or en dashes");
  ok(/StudyStore (wrote this page and )?sells/.test(h), name + ": discloses that StudyStore sells a product");
  ok(h.includes("Checked 2026-10-21") || h.includes("checked 2026-10-21"), name + ": dated");
  ok(/"@type": "Article"/.test(h), name + ": Article JSON-LD");
  ok(h.includes('data-waitlist'), name + ": opt-in box");
}
// every third-party or maker number row links its source with a check date
const sourced = (r) => /<a href="https:\/\/[^"]+" rel="noopener">[^<]+<\/a> \((own page|third-party page|AnkiWeb shared-deck listing, uploader not verified as the maker)(, page dated \d{4}-\d\d-\d\d)?, checked \d{4}-\d\d-\d\d\)/.test(r);
const pkSection = (decks.match(/<h2 id="pankow-deck">.*?(?=<h2>)/s) || [""])[0];
const deckRows = rows(decks.replace(pkSection, "")).filter((r) => !r.includes("StudyStore packs"));
ok(deckRows.length === data.decks.length && deckRows.every(sourced), "every competitor deck row is sourced and dated");
ok(data.decks.every((x) => deckRows.find((r) => r.includes(`<strong>${x.name}</strong>`)).includes("(approximate)") === !!x.approximate), "approximate deck sizes marked, exact ones not");
ok(!/AnKing[^.<]*(is|are) free/.test(decks) && decks.includes("AnKing now needs a paid AnkiHub plan") && data.decks[0].price.includes("$6 a month or $66 a year"), "AnKing is not called free; price matches its row");
ok(deckRows.filter((r) => /<strong>(MileDown|Pankow)/.test(r)).length === 2 && deckRows.filter((r) => /<strong>(MileDown|Pankow)/.test(r)).every((r) => r.includes("premiermcatprep.com")), "third-party card counts link their source");
const ch = data.decks.find((r) => r.name === "Captain Hook");
ok(ch.size.includes(ch.cards.toLocaleString("en-US") + " cards") && decks.includes("its wiki counts " + ch.cards.toLocaleString("en-US") + " cards"), "Captain Hook size matches its sourced row");
ok(decks.includes("AnKing already includes Pankow") && decks.includes("community.ankihub.net/t/anking-mcat-deck-wiki/132979"), "AnKing/Pankow answer links the AnKing wiki");
ok(!decks.includes("AnKing is the largest"), "no unsupported largest-deck claim");
const cards = site.products.filter((p) => p.status === "available").reduce((s, p) => s + p.contents.cards, 0);
ok(decks.includes(cards.toLocaleString("en-US") + " cards across"), "StudyStore card count from site.json");
const pk = data.decks.find((r) => r.name.startsWith("Pankow"));
const n = (x) => x.toLocaleString("en-US");
ok(pk.size.includes(n(pk.notes) + " notes") && pk.size.includes("about " + n(pk.cards_approx) + " cards"), "Pankow notes/cards fields match the sourced size text");
const metaDesc = (decks.match(/<meta name="description" content="([^"]+)"/) || [])[1] || "";
ok(metaDesc.includes(n(pk.notes) + " notes") && metaDesc.includes(n(pk.cards_approx) + " cards") && metaDesc.length <= 170, "deck page description answers the Pankow size, within 170 chars");
ok(decks.includes("Its AnkiWeb listing shows " + n(pk.notes) + " notes; one third-party guide counts about " + n(pk.cards_approx) + " cards"), "short version states the Pankow size with attribution");
const ups = data.pankow_uploads, upRows = rows(pkSection);
ok(upRows.length === ups.rows.length && ups.rows.every((u) => upRows.some((r) => r.includes(`<td>${u.id}</td>`) && r.includes(`<td class=n>${n(u.notes)}</td>`) && r.includes(`<td class=n>${n(u.images)}</td>`) && r.includes(u.updated))), "every Pankow upload row matches the data");
ok(pkSection.includes(ups.as_of) && pkSection.includes("does not say whether any of them was posted by the deck's author"), "Pankow uploads are dated and not credited to the author");
const same = ups.rows.filter((u) => u.notes === pk.notes);
ok(pk.url.endsWith("/" + ups.rows[0].id) && pkSection.includes(`href="${pk.url}"`) && same.length > 1 && same.every((u) => u.images === same[0].images), "the source upload is listed first; the copies share note and image counts");
ok(cost.includes("Estimate, not advice"), "cost page: YMYL label");
const tableRows = rows(cost).filter((r) => r.includes('rel="noopener"'));
ok(tableRows.length === 3 + 7 + data.courses.length, "fee, prep and course rows each carry a source");
ok(tableRows.every(sourced), "every fee, prep and course row sourced and dated");
ok(data.courses.filter((c) => c.source_type !== "own").every((c) => cost.includes(c.company) && c.approximate), "third-party course prices marked approximate");
const A = Object.fromEntries(data.aamc.map((a) => [a.id, a.price_usd]));
const uq = data.courses.find((c) => c.id === "uworld_qbank_90").price_usd;
const fmt = (x) => "$" + x.toLocaleString("en-US", { minimumFractionDigits: x % 1 ? 2 : 0, maximumFractionDigits: 2 });
ok(cost.includes(`<td class=n>${fmt(A.reg_standard + A.pe1)}</td>`), "free route total");
ok(cost.includes(`<td class=n>${fmt(A.reg_standard + A.bundle)}</td>`), "official prep route total");
ok(cost.includes(`<td class=n>${fmt(A.reg_standard + A.bundle + uq)}</td>`), "qbank route total");
ok(A.reg_standard === 360 && A.reg_fap === 145, "AAMC 2027 registration fees as checked");
ok(data.courses.filter((c) => c.from).every((c) => cost.includes(`<td class=n>from $${c.price_usd.toLocaleString("en-US")}`)), "'From' prices keep the word from");
ok(!decks.includes("AnkiWeb</a> (own page"), "AnkiWeb listings are not labeled as the maker's own page");
ok([decks, cost].every((h) => (h.match(/<div class="tablewrap"/g) || []).length === (h.match(/<div class="tablewrap" role="region" aria-label="[^"]+" tabindex="0">/g) || []).length), "scrollable tables are focusable labeled regions");
const full = data.courses.filter((c) => c.full_course), maxc = full.reduce((a, c) => (c.price_usd > a.price_usd ? c : a));
const scenRow = rows(cost).find((r) => r.includes("Full prep course")) || "";
ok(!maxc.approximate || /to (from )?\$[\d,]+ \(approximate\)<\/td><\/tr>?$/.test(scenRow.trim()) || scenRow.endsWith("(approximate)</td>"), "course-route total keeps (approximate) on an approximate upper bound");
console.log(`${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
