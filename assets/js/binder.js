/* Binder hero (binder_hero.py): one Download button that routes by device, and the background video.
   - Windows: the Windows installer. Mac: the Apple Silicon DMG plus an Intel note. iPhone, iPad, Android: the web app
     with Add to Home Screen steps. Anything else (Linux, ChromeOS) keeps the no-JS link to binder.html#download.
   - The video has no <source> in the HTML. It is added here only with motion allowed, no Save-Data, a WebM-capable
     browser and a viewport of 700px or more (the 720p file below 1200px). Otherwise the poster stays. */
(function () {
  "use strict";
  var W = window, D = document;

  function detect(ua, platform, touch) {
    ua = ua || ""; platform = platform || "";
    if (/Android/i.test(ua)) return "android";
    if (/iPhone|iPod/.test(ua)) return "iphone";
    if (/iPad/.test(ua) || (/Mac/.test(ua + " " + platform) && touch > 1)) return "ipad"; // iPadOS reports a Mac UA
    if (/Windows/.test(ua) || /^Win/.test(platform)) return "win";
    if (/Mac OS X|Macintosh/.test(ua) || /^Mac/.test(platform)) return "mac";
    return null;
  }

  function videoChoice(width, reduceMotion, saveData) {
    if (reduceMotion || saveData || !(width >= 700)) return "";
    return width < 1200 ? "720" : "full";
  }

  var LABEL = { win: "Download for Windows", mac: "Download for Mac", iphone: "Open Binder on this phone",
                android: "Open Binder on this phone", ipad: "Open Binder on this iPad" };

  function route(os) {
    if (!os) return;
    D.documentElement.setAttribute("data-binder-os", os);
    var btns = D.querySelectorAll("a[data-binder-dl]");
    for (var i = 0; i < btns.length; i++) {
      var a = btns[i], box = a.parentNode;
      var href = os === "win" ? a.getAttribute("data-win") : os === "mac" ? a.getAttribute("data-mac") : a.getAttribute("data-pwa");
      if (!href) continue;
      a.setAttribute("href", href);
      var lab = a.querySelector(".bh-dl-label"); if (lab) lab.textContent = LABEL[os];
      var mobile = os !== "win" && os !== "mac";
      if (mobile) a.setAttribute("rel", "noopener");
      var note = box.querySelector('[data-binder-note="' + (mobile ? "mobile" : os) + '"]');
      if (note) {
        note.hidden = false;
        var steps = note.querySelectorAll("[data-binder-steps]");
        for (var j = 0; j < steps.length; j++) steps[j].hidden = steps[j].getAttribute("data-binder-steps") !== (os === "android" ? "android" : "ios");
      }
    }
  }

  function video() {
    var v = D.querySelector("video[data-binder-video]");
    if (!v || v.closest("[hidden]") || !v.canPlayType || !v.canPlayType('video/webm; codecs="vp9"')) return;
    var mq = W.matchMedia ? W.matchMedia("(prefers-reduced-motion: reduce)") : null;
    var c = W.navigator.connection;
    var pick = videoChoice(W.innerWidth, !!(mq && mq.matches), !!(c && c.saveData));
    if (!pick) return;
    var s = D.createElement("source");
    s.src = v.getAttribute(pick === "720" ? "data-src-720" : "data-src");
    s.type = "video/webm";
    v.appendChild(s);
    v.addEventListener("playing", function () { v.classList.add("on"); });
    v.load();
    var play = function () { var p = v.play(); if (p && p.catch) p.catch(function () {}); };
    play();
    if (mq && mq.addEventListener) mq.addEventListener("change", function () { if (mq.matches) v.pause(); else play(); });
    if ("IntersectionObserver" in W) { // stop decoding while the hero is off screen
      new W.IntersectionObserver(function (es) {
        if (mq && mq.matches) return;
        if (es[0].isIntersecting) play(); else v.pause();
      }).observe(v);
    }
  }

  W.ssBinder = { detect: detect, videoChoice: videoChoice }; // for tests
  if (W.__ssBinderTest) return;
  function init() {
    var n = W.navigator;
    route(detect(n.userAgent, n.platform, n.maxTouchPoints || 0));
    video();
  }
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", init); else init();
})();
