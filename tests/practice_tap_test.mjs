// Practice pages: a choice can be tapped to answer it. Runs the real practiceTap block from site.js on a tiny DOM,
// and checks the built pages carry the markup it needs. Run after build.py: node tests/practice_tap_test.mjs
import { readFileSync, readdirSync } from "node:fs";
let pass = 0, fail = 0;
const ok = (c, n) => { if (c) pass++; else { fail++; console.log("FAIL:", n); } };
const rd = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");

const src = rd("assets/js/site.js").match(/\(function practiceTap\(\) \{[\s\S]*?\n  \}\)\(\);/)[0];

class El {
  constructor(tag) { this.tag = tag; this.kids = []; this.parentNode = null; this.ls = {}; this.cls = new Set(); this._t = ""; this.disabled = false; this._open = false;
    this.classList = { add: (c) => this.cls.add(c), contains: (c) => this.cls.has(c) }; }
  set className(c) { this.cls = new Set(c.split(" ")); this.classList.add = (x) => this.cls.add(x); }
  get firstChild() { return this.kids[0] || null; }
  appendChild(c) { if (c.parentNode) c.parentNode.kids.splice(c.parentNode.kids.indexOf(c), 1); c.parentNode = this; this.kids.push(c); return c; }
  insertBefore(c, ref) { c.parentNode = this; this.kids.splice(this.kids.indexOf(ref), 0, c); return c; }
  setAttribute(k, v) { this[k] = v; }
  addEventListener(e, f) { (this.ls[e] ||= []).push(f); }
  fire(e) { (this.ls[e] || []).forEach((f) => f()); }
  get open() { return this._open; }
  set open(v) { if (v !== this._open) { this._open = v; this.fire("toggle"); } }
  get textContent() { return this._t + this.kids.map((k) => k.textContent).join(""); }
  set textContent(t) { this._t = t; this.kids = []; }
  all(f) { return this.kids.flatMap((k) => [...(f(k) ? [k] : []), ...k.all(f)]); }
}
const el = (tag, cls, text, ...kids) => { const e = new El(tag); if (cls) e.className = cls; if (text) e._t = text; kids.forEach((k) => e.appendChild(k)); return e; };
const match = (sel) => (e) => sel === ".pq" ? e.cls.has("pq") : sel === "ol.choices" ? e.cls.has("choices") : sel === ".ans" ? e.cls.has("ans")
  : sel === "[data-pqresult]" ? e.tag === "result" : sel === "[data-pqhint]" ? e.tag === "hint" : e.tag === sel;

function page(answers) {
  const root = el("body", "", "", el("hint", "", "old"));
  answers.forEach((a, i) => {
    const s = el("section", "pq", "", el("ol", "choices", "", ..."wxyz".split("").map((t) => el("li", "", "", el("text", "", t)))),
      el("details", "", "", el("span", "ans", `Answer: ${a}.`)));
    s.id = "q" + (i + 1); root.appendChild(s);
  });
  root.appendChild(el("result"));
  const D = { createElement: (t) => el(t), createTextNode: (t) => el("text", "", t) };
  const $$ = (s, r) => (r || root).all(match(s)), $ = (s, r) => $$(s, r)[0] || null;
  new Function("D", "$", "$$", src)(D, $, $$);
  const qs = $$(".pq");
  return { root, $, btn: (q, j) => $$("button", qs[q])[j], say: (q) => qs[q].all((e) => e.cls.has("pqsay"))[0].textContent, det: (q) => $("details", qs[q]), out: () => $("[data-pqresult]") };
}

let p = page(["C", "A", "B"]);
ok(p.btn(0, 2).textContent === "Cy", "choice text is kept and lettered");
p.btn(0, 2).fire("click");
ok(p.say(0) === "Correct. Score: 1 of 1.", "right answer scored: " + p.say(0));
ok(p.det(0).open && p.btn(0, 2).cls.has("right") && p.btn(0, 0).disabled, "explanation opens, answer marked, choices locked");
p.btn(0, 1).fire("click");
ok(p.say(0) === "Correct. Score: 1 of 1.", "a second tap changes nothing");
p.btn(1, 3).fire("click");
ok(p.say(1) === "Not quite. The answer is A. Score: 1 of 2." && p.btn(1, 3).cls.has("wrong") && p.btn(1, 0).cls.has("right"), "wrong answer: " + p.say(1));
ok(p.out().textContent === "", "no result until every question is done");
p.det(2).open = true;
ok(p.btn(2, 1).disabled && p.btn(2, 1).cls.has("right"), "opening the explanation first locks the question");
ok(p.out().textContent === "You got 1 of 2 right.Missed: question 2Opened without answering: question 3", "result: " + p.out().textContent);
ok(p.out().all((e) => e.tag === "a").map((a) => a.href).join() === "#q2,#q3", "result links to the questions");
p.det(0).open = false; p.det(0).open = true;
ok(p.out().textContent.match(/You got/g).length === 1, "reopening an explanation does not repeat the result");
p = page(["D"]); p.det(0).open = true;
ok(p.out().textContent === "You opened every explanation without answering.", "nothing answered: " + p.out().textContent);

// A fixed light background made every explanation unreadable in dark mode (near-white text on white).
const style = rd("practice_build.py").match(/STYLE = """<style>([\s\S]*?)<\/style>/)[1];
ok(!/#[0-9a-f]{3,8}\b/i.test(style.replace(/#\{/g, "")), "practice styles use theme colours only, so dark mode stays readable");
ok(!/display:none/.test(style), "live regions stay rendered so screen readers announce them");
const vars = new Set([...rd("assets/style.css").matchAll(/(--[\w-]+):/g)].map((m) => m[1]));
for (const m of style.matchAll(/\.pq (?:details|th|ol)[^{]*\{([^}]*)\}/g)) for (const v of m[1].matchAll(/var\((--[\w-]+)\)/g)) ok(vars.has(v[1]), "defined colour " + v[1]);

const pages = readdirSync(new URL("../practice/", import.meta.url)).filter((f) => f.endsWith(".html") && f !== "index.html");
ok(pages.length > 80, "practice pages built");
for (const f of pages) {
  const h = rd("practice/" + f), qs = h.match(/<section class="pq"[\s\S]*?<\/section>/g) || [];
  ok(qs.length >= 8 && qs.every((q) => (q.match(/<ol class="choices" type="A">([\s\S]*?)<\/ol>/)?.[1].match(/<li>/g) || []).length === 4 && /class="ans">Answer: [A-D]\./.test(q)), f + ": 4 choices and a lettered answer each");
  ok(/href="#questions"/.test(h) && /id="questions"/.test(h) && /data-pqresult/.test(h) && /assets\/js\/site\.js/.test(h), f + ": jump link, result slot and script");
}
console.log(`practice_tap_test: ${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
