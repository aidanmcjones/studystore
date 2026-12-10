// Pages middleware: one indexable URL per page.
// - apex studystore.co -> https://www.studystore.co (301 GET/HEAD, 308 other methods so POST bodies survive)
// - /x.html -> /x and /d/index.html -> /d/ in the SAME hop (Pages alone answers these with a 308, and an apex
//   .html URL took two hops: apex -> www/x.html -> www/x). Query strings are kept.
// - retired URLs (functions/_lib/redirects.js, generated with _redirects) go to their final page in the same hop,
//   with or without a trailing slash.
// - slash form is fixed in the same hop too: /d -> /d/ for directory pages (functions/_lib/dirs.js), /x/ -> /x for
//   everything else (the static host would otherwise add a second 308).
// - *.pages.dev (production alias and branch previews) is served as-is but marked noindex, so the Pages host
//   never competes with www in search.
import { REDIRECTS } from "./_lib/redirects.js";
import { DIRS } from "./_lib/dirs.js";

const CANON = "https://www.studystore.co";

export function cleanPath(p) {
  if (p.startsWith("/api/") || p.startsWith("/cdn-cgi/")) return p;
  if (p === "/index.html") return "/";
  if (p.endsWith("/index.html")) return p.slice(0, -"index.html".length);
  if (p.endsWith(".html")) return p.slice(0, -".html".length);
  return p;
}

// The one canonical path for a GET/HEAD request path.
export function finalPath(p) {
  let path = cleanPath(p);
  if (path.startsWith("/api/") || path.startsWith("/cdn-cgi/")) return path;
  const bare = path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
  if (REDIRECTS[bare]) return REDIRECTS[bare]; // retired product or merged note: straight to the final page
  if (bare !== path && !DIRS.has(path)) return bare; // /x/ -> /x
  if (bare === path && DIRS.has(path + "/")) return path + "/"; // /d -> /d/
  return path;
}

// Removed pages that must answer 404 even if an edge copy of the old page survives (Binder source page, 2026-12-09).
export const GONE = new Set(["/binder/source", "/qbank/source"]);

async function gone(context, url) {
  let body = "Not found";
  try {
    const nf = await context.env.ASSETS.fetch(new URL("/404", url));
    if (nf.ok) body = await nf.text();
  } catch (e) { /* plain-text fallback */ }
  return new Response(body, { status: 404, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
}

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const host = url.hostname;
  const method = context.request.method;
  const read = method === "GET" || method === "HEAD";
  if (host === "studystore.co" || host === "www.studystore.co") {
    const path = read ? finalPath(url.pathname) : url.pathname;
    if (host === "studystore.co" || path !== url.pathname) {
      return Response.redirect(CANON + path + url.search, read ? 301 : 308);
    }
    if (read && GONE.has(path)) return gone(context, url);
    return context.next();
  }
  const res = await context.next();
  if (host.endsWith(".pages.dev")) {
    const out = new Response(res.body, res);
    out.headers.set("X-Robots-Tag", "noindex");
    return out;
  }
  return res;
}
