"""Shared Binder hero, download button and phone block for the home page, /binder and the thanks page.

One component so the three pages match: same type scale, button, spacing and colors (CSS block `.binderhero` in
assets/style.css). The background video has no <source> in the HTML: assets/js/binder.js injects it, and only when
the visitor allows motion, is not on Save-Data and has a screen at least 700px wide. Everyone else gets the poster.
Video: original procedural render (flashcards linked by a learning network, seamless 12 s loop), made by
tools/binder_hero_video/build.sh from scene.html. No stock footage, so no third-party licence.
"""
import html

import qrcodegen

VIDEO = "assets/video/binder-hero"
_qr_cache = {}


def qr_svg(url, label):
    """Inline SVG QR code for `url` (vendored qrcodegen, ECC medium). One path, dark modules on a white square."""
    if url not in _qr_cache:
        qr = qrcodegen.QrCode.encode_text(url, qrcodegen.QrCode.Ecc.MEDIUM)
        n, b = qr.get_size(), 4
        d = "".join(f"M{x + b},{y + b}h1v1h-1z" for y in range(n) for x in range(n) if qr.get_module(x, y))
        _qr_cache[url] = (f'<svg class="bh-qr" viewBox="0 0 {n + 2 * b} {n + 2 * b}" role="img" aria-label="{html.escape(label)}" '
                          f'shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path fill="#0d1512" d="{d}"/></svg>')
    return _qr_cache[url]


def trial_line(q):
    return f'{q["trial_days"]} days free, then {html.escape(q["monthly"]["price"])} or {html.escape(q["price"])}'


def download_button(q):
    """The one primary Download button. No-JS: a link to the downloads list. binder.js relabels it by OS."""
    dl = q["download_latest"]
    return (f'<a class="btn bh-dl" href="{{{{root}}}}binder.html#download" data-binder-dl '
            f'data-mac="{html.escape(dl["mac"])}" data-win="{html.escape(dl["win"])}" data-pwa="{html.escape(q["web_app_url"])}">'
            '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 3v12m0 0-5-5m5 5 5-5M5 20h14" '
            'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
            '<span class="bh-dl-label">Download Binder</span></a>'
            '<p class="bh-note" data-binder-note="mac" hidden>Apple Silicon. Intel Mac? <a href="'
            f'{html.escape(q["web_app_url"])}" rel="noopener">Use the web app</a>.</p>'
            '<p class="bh-note" data-binder-note="mobile" hidden><span data-binder-steps="ios">Then tap Share and choose Add to Home Screen.</span>'
            '<span data-binder-steps="android">Then open the browser menu and choose Install app.</span></p>')


def hero(q, *, level="h2", eyebrow, title, lead, video=True, after="", hid="binder", plans=True, phone_link=True):
    """Full-bleed Binder hero. `level` keeps one h1 per page (h2 on home, where the offer hero holds the h1)."""
    poster = f'{{{{root}}}}{VIDEO}-poster.webp'
    if video:
        media = (f'<video class="bh-vid" autoplay muted loop playsinline preload="metadata" aria-hidden="true" poster="{poster}" '
                 f'data-binder-video data-src="{{{{root}}}}{VIDEO}.webm" data-src-720="{{{{root}}}}{VIDEO}-720.webm"></video>')
    else:
        media = f'<img src="{poster}" alt="" width="1920" height="1080" decoding="async">'
    links = []
    if plans:
        links.append('<a href="{{root}}binder.html#buy">See plans</a>')
    if phone_link:
        links.append('<a href="{{root}}binder.html#phone">Put it on your phone</a>')
    more = f' <span class="bh-links">{" ".join(links)}</span>' if links else ""
    return (f'<section class="binderhero" id="{hid}">'
            f'<div class="bh-media" aria-hidden="true">{media}</div>'
            f'<div class="wrap"><div class="bh-copy">'
            f'<p class="bh-eyebrow mono">{eyebrow}</p>'
            f'<{level} class="bh-title">{title}</{level}>'
            f'<p class="bh-lead">{lead}</p>'
            f'<div class="bh-cta">{download_button(q)}'
            f'<p class="bh-terms">{trial_line(q)}.{more}</p></div>'
            f'{after}</div></div></section>'
            '<script src="{{root}}assets/js/binder.js" defer></script>')


def phone_block(q, *, level="h2", hid="phone"):
    """QR code to the web app plus three steps. Same dark styling as the hero."""
    url = q["web_app_url"]
    host = html.escape(url.split("://", 1)[-1].rstrip("/"))
    return (f'<section class="binderphone" id="{hid}"><div class="wrap bp-grid">'
            f'<div class="bp-qr">{qr_svg(url, "QR code that opens the Binder web app at " + host)}</div>'
            f'<div class="bp-copy"><p class="bh-eyebrow mono">Phone and tablet</p>'
            f'<{level} class="bp-title">Put it on your phone</{level}>'
            '<ol class="bp-steps">'
            f'<li><b>Scan the code</b> with your phone camera, or open <a href="{html.escape(url)}" rel="noopener">{host}</a>.</li>'
            '<li><b>Add it to your Home Screen.</b> iPhone or iPad: tap Share, then Add to Home Screen. Android: open the menu, then Install app.</li>'
            '<li><b>Sign in with the same email.</b> Your decks and reviews follow you.</li>'
            '</ol></div></div></section>')


def download_list(q):
    """The no-JS fallback target (#download on /binder): both installers and the web app."""
    dl = q["download_latest"]
    return ('<ul class="bh-dllist">'
            f'<li><a href="{html.escape(dl["mac"])}" rel="nofollow">Download for Mac</a> (Apple Silicon). Intel Mac? Use the web app.</li>'
            f'<li><a href="{html.escape(dl["win"])}" rel="nofollow">Download for Windows</a> (64-bit).</li>'
            f'<li><a href="{html.escape(q["web_app_url"])}" rel="noopener">Open the web app</a> on a phone or tablet, then add it to your Home Screen.</li>'
            '</ul>')


LEAD = ("The flashcard app for med, vet, dental and pre-med students. Binder brings each card back right before you'd "
        "forget it, opens the Anki decks you already use, and goes with you from laptop to phone.")


def tokens(q):
    """%%qb_hero_*%% tokens for the three pages."""
    return {
        "qb_hero_home": hero(q, level="h2", eyebrow="Binder, the flashcard app", title="Review less. Remember more.", lead=LEAD),
        "qb_hero_page": hero(q, level="h1", eyebrow="Binder, the flashcard app", title="Review less. Remember more.", lead=LEAD,
                             hid="top"),
        "qb_hero_thanks": hero(q, level="h1", eyebrow="Order complete", title="Binder is yours. Let's set it up.",
                               lead="Four steps and you're studying on every device.", video=False, plans=False, phone_link=False,
                               hid="binder-setup",
                               after=('<ol class="bh-steps">'
                                      '<li><b>Download.</b> The button above picks Mac or Windows for this computer.</li>'
                                      '<li><b>Open it.</b> The first launch needs one extra click, shown below under How to open.</li>'
                                      '<li><b>Sign in with your checkout email.</b> Or enter the license key (it starts with <code>BND</code>) from your order.</li>'
                                      '<li><b>Add your phone.</b> Scan the code below and add Binder to your Home Screen.</li>'
                                      '</ol>')),
        "qb_phone": phone_block(q),
        "qb_dl_list": download_list(q),
        "qb_trial_line": trial_line(q),
    }
