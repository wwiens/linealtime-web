// Lineal Time — small progressive enhancements. The page works without this.
(function () {
  "use strict";

  var DAY_START = 6 * 60;          // 6 AM, in minutes
  var DAY_LENGTH = 18 * 60;        // 6 AM to midnight
  var NEXT_EVENT = 22 * 60;        // sample "Night shift" at 10 PM
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- Hero: cross-fade through the faces ----------
  var hero = document.querySelector("[data-hero]");
  if (hero) {
    var imgs = hero.querySelectorAll(".hero-img");
    var dots = document.querySelectorAll("[data-dot]");
    var nameEl = document.querySelector("[data-hero-name]");
    var secs = Math.max(2, parseInt(hero.dataset.cycleSeconds, 10) || 5);
    var current = 0;
    var timer = null;

    var show = function (i) {
      current = (i + imgs.length) % imgs.length;
      imgs.forEach(function (img, k) {
        var on = k === current;
        img.classList.toggle("is-active", on);
        img.setAttribute("aria-hidden", on ? "false" : "true");
      });
      dots.forEach(function (d, k) {
        d.classList.toggle("is-active", k === current);
        d.setAttribute("aria-current", k === current ? "true" : "false");
      });
      if (nameEl) nameEl.textContent = imgs[current].dataset.name;
    };

    var start = function () {
      if (reduceMotion) return;
      stop();
      timer = setInterval(function () { show(current + 1); }, secs * 1000);
    };
    var stop = function () { if (timer) clearInterval(timer); timer = null; };

    dots.forEach(function (d) {
      d.addEventListener("click", function () { show(+d.dataset.dot); start(); });
    });

    // Like the clock: swipe or tap to change face.
    var x0 = null;
    hero.addEventListener("pointerdown", function (e) { x0 = e.clientX; });
    hero.addEventListener("pointerup", function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0;
      x0 = null;
      show(Math.abs(dx) > 40 && dx > 0 ? current - 1 : current + 1);
      start();
    });

    document.addEventListener("visibilitychange", function () {
      document.hidden ? stop() : start();
    });
    start();
  }

  // ---------- "Now" on the line and the CTA bars ----------
  var nowRoot = document.querySelector("[data-now]");
  var bars = document.querySelectorAll("[data-bars] .bar");

  var setText = function (sel, text) {
    var el = document.querySelector(sel);
    if (el) el.textContent = text;
  };

  var update = function () {
    var now = new Date();
    var mins = now.getHours() * 60 + now.getMinutes();
    var frac = Math.min(1, Math.max(0, (mins - DAY_START) / DAY_LENGTH));
    var pct = (frac * 100).toFixed(2) + "%";

    if (nowRoot) {
      var h12 = ((now.getHours() + 11) % 12) + 1;
      var mm = String(now.getMinutes()).padStart(2, "0");
      var until = NEXT_EVENT - mins;
      if (until < 0) until += 24 * 60;

      setText("[data-now-time]", h12 + ":" + mm);
      setText("[data-now-mer]", now.getHours() < 12 ? "AM" : "PM");
      setText("[data-now-past]", Math.round(frac * 100) + "%");
      setText("[data-now-until]", Math.floor(until / 60) + "h " + (until % 60) + "m");
      var fill = document.querySelector("[data-now-fill]");
      var dot = document.querySelector("[data-now-dot]");
      if (fill) fill.style.width = pct;
      if (dot) dot.style.left = pct;
    }

    if (bars.length) {
      var last = bars.length - 1;
      var nowK = Math.round(frac * last);
      bars.forEach(function (b, k) {
        b.classList.toggle("is-now", k === nowK);
        b.style.background = k < nowK ? "hsl(" + Math.round((k / last) * 140) + ", 84%, 58%)" : "";
      });
    }
  };

  update();
  setInterval(update, 30 * 1000);
})();
