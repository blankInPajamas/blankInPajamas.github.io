// Portfolio — plain JS, no dependencies.
// 1. Two-pane navigation: show one section at a time (desktop), driven by the URL hash.
// 2. Click-to-copy email.
// 3. Lazy play/pause for project videos.

(function () {
  "use strict";

  var panels = Array.prototype.slice.call(document.querySelectorAll(".panel"));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll("[data-nav]"));
  var desktop = window.matchMedia("(min-width: 900px)");
  var main = document.querySelector(".content");
  // Sections shown together on the default view (from "Home:" in information.md).
  var home = (main.getAttribute("data-home") || "").split(" ").filter(Boolean);
  if (!home.length && panels[0]) home = [panels[0].id];
  var defaultId = home[0];

  /* ---------- 1. sections ---------- */

  function show(id, fromNav) {
    var target = document.getElementById(id);
    if (!target || !target.classList.contains("panel")) id = defaultId;

    var isHome = id === defaultId;
    main.classList.toggle("home", isHome && home.length > 1);
    panels.forEach(function (p) {
      p.classList.toggle("active", isHome ? home.indexOf(p.id) !== -1 : p.id === id);
    });
    navLinks.forEach(function (a) {
      if (a.getAttribute("data-nav") === id) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });

    if (!fromNav) return;
    var title = document.getElementById(id + "-title");
    if (title) {
      title.setAttribute("tabindex", "-1");
      title.focus({ preventScroll: true });
    }
    window.scrollTo(0, 0);
  }

  show(location.hash.slice(1), false);

  // Desktop: switch sections without letting the browser jump to the anchor.
  // (Small screens keep normal anchor links, since every section is visible.)
  navLinks.forEach(function (a) {
    a.addEventListener("click", function (e) {
      if (!desktop.matches || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      var id = a.getAttribute("data-nav");
      if (location.hash.slice(1) !== id) history.pushState(null, "", "#" + id);
      show(id, true);
    });
  });

  // Back/forward buttons and hand-typed hashes.
  window.addEventListener("hashchange", function () {
    if (!desktop.matches) return;
    show(location.hash.slice(1), true);
    requestAnimationFrame(function () { window.scrollTo(0, 0); });
  });

  /* ---------- 1b. project filters ---------- */

  document.querySelectorAll(".filters").forEach(function (bar) {
    var panel = bar.closest(".panel");
    var buttons = bar.querySelectorAll(".filter");
    var items = panel.querySelectorAll("[data-cat]");

    function apply(filter) {
      var order = 0;
      var first = true;
      buttons.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === filter));
      });
      items.forEach(function (el) {
        var show = filter === "all" || el.getAttribute("data-cat") === filter;
        el.hidden = !show;
        el.classList.remove("is-first");
        if (!show) return;
        if (first) { el.classList.add("is-first"); first = false; }
        el.style.setProperty("--i", order++); // restart the print-in stagger
      });
    }

    bar.addEventListener("click", function (e) {
      var b = e.target.closest(".filter");
      if (b) apply(b.getAttribute("data-filter"));
    });
    apply("all");
  });

  /* ---------- 2. click-to-copy email ---------- */

  document.querySelectorAll("[data-copy]").forEach(function (a) {
    var note = a.parentElement.querySelector(".copied");
    var timer;
    a.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !navigator.clipboard) return;
      e.preventDefault();
      navigator.clipboard.writeText(a.getAttribute("data-copy")).then(
        function () {
          if (!note) return;
          note.textContent = "copied";
          clearTimeout(timer);
          timer = setTimeout(function () { note.textContent = ""; }, 1600);
        },
        function () { location.href = a.href; } // fall back to mailto:
      );
    });
  });

  /* ---------- 3. videos ---------- */

  var videos = document.querySelectorAll("video[data-lazy]");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (videos.length && "IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.preload = "auto"; en.target.play().catch(function () {}); }
        else en.target.pause();
      });
    });
    videos.forEach(function (v) { io.observe(v); });
  }
})();
