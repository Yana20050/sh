/* Hero video = the recorded story clip. The first ~3.5 s of the clip is its own camera intro; after the first run it loops only the hero part. */
(function () {
  "use strict";
  var v = document.querySelector(".hero-video");
  if (!v) return;
  var START = typeof window.HERO_START === "number" ? window.HERO_START : 0;
  var LOOP = 3.0;
  var src = v.querySelector("source");
  if (src) src.src = "media/hero-story.mp4?v=4"; else v.src = "media/hero-story.mp4?v=4";
  v.removeAttribute("loop");
  /* autoplay-safe: muted + inline, so phones start the video without any tap */
  v.muted = true; v.defaultMuted = true;
  v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("webkit-playsinline", ""); v.setAttribute("preload", "auto");
  v.removeAttribute("autoplay");
  v.load();
  var started = false;
  function begin() {
    if (started) return;
    started = true;
    function go() { try { v.currentTime = START; } catch (e) {} var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    if (v.readyState >= 3) go(); else v.addEventListener("canplay", go, { once: true });
  }
  function again() { try { v.currentTime = LOOP; } catch (e) {} var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  function kick() { if (started && v.paused) { var q = v.play(); if (q && q.catch) q.catch(function () {}); } }
  ["loadeddata", "canplay", "canplaythrough", "playing", "pause"].forEach(function (ev) { v.addEventListener(ev, function () { if (ev === "pause" && document.hidden) return; kick(); }); });
  document.addEventListener("visibilitychange", function () { if (!document.hidden) kick(); });
  window.addEventListener("pageshow", kick);
  window.addEventListener("scroll", kick, { passive: true, once: true });
  v.addEventListener("ended", again);
  v.addEventListener("timeupdate", function () { if (v.duration && v.currentTime >= v.duration - 0.06) again(); });
  var ld = document.querySelector(".site-loader");
  if (window.__vintro) {
    window.addEventListener("vintro:open", begin, { once: true });
    setTimeout(begin, 12000);
  } else if (ld && getComputedStyle(ld).display !== "none") {
    ld.addEventListener("animationend", function (e) { if (/site-loader-hide/.test(e.animationName)) begin(); });
    setTimeout(begin, 4200);
  } else {
    begin();
  }
})();
