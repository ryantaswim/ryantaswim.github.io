/* Ryan Taswim Putra — portfolio: active nav + image lightbox. No dependencies. */
(function () {
  "use strict";

  /* ---- active section in the nav ---- */
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav a"));
  var targets = links
    .map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); })
    .filter(Boolean);
  if ("IntersectionObserver" in window && targets.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) {
          a.setAttribute("aria-current", String(a.getAttribute("href") === "#" + e.target.id));
        });
        var active = document.querySelector('.nav a[aria-current="true"]');
        if (active && active.scrollIntoView) {
          var nav = active.parentElement;
          nav.scrollTo({ left: active.offsetLeft - 24, behavior: "auto" });
        }
      });
    }, { rootMargin: "-35% 0px -60% 0px" });
    targets.forEach(function (t) { io.observe(t); });
    window.addEventListener("scroll", function () {
      if (window.scrollY < targets[0].offsetTop - 200) {
        links.forEach(function (a) { a.removeAttribute("aria-current"); });
      }
    }, { passive: true });
  }

  /* ---- lightbox ---- */
  var zooms = Array.prototype.slice.call(document.querySelectorAll("a.zoom"));
  var dlg = document.getElementById("lightbox");
  if (!dlg || !zooms.length || typeof dlg.showModal !== "function") return;
  var img = dlg.querySelector("img");
  var cap = dlg.querySelector(".lb-cap");
  var cur = 0;

  function show(i) {
    cur = (i + zooms.length) % zooms.length;
    var a = zooms[cur];
    var thumb = a.querySelector("img");
    img.src = a.getAttribute("href");
    img.alt = thumb ? thumb.alt : "";
    cap.textContent = a.getAttribute("data-caption") || (thumb ? thumb.alt : "");
  }
  function open(i) { show(i); if (!dlg.open) dlg.showModal(); }

  zooms.forEach(function (a, i) {
    a.addEventListener("click", function (ev) {
      if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button === 1) return;
      ev.preventDefault();
      open(i);
    });
  });
  dlg.querySelector(".lb-close").addEventListener("click", function () { dlg.close(); });
  dlg.querySelector(".lb-prev").addEventListener("click", function () { show(cur - 1); });
  dlg.querySelector(".lb-next").addEventListener("click", function () { show(cur + 1); });
  dlg.addEventListener("click", function (ev) { if (ev.target === dlg) dlg.close(); });
  dlg.addEventListener("keydown", function (ev) {
    if (ev.key === "ArrowLeft") { ev.preventDefault(); show(cur - 1); }
    if (ev.key === "ArrowRight") { ev.preventDefault(); show(cur + 1); }
  });
  dlg.addEventListener("close", function () { img.removeAttribute("src"); });
})();
