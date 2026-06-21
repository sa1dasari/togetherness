/* =========================================================
   Nav behavior:
   - Fades in after the visitor starts scrolling (cinematic hero)
   - Scroll-spy highlights the active section pill
========================================================= */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const nav = document.getElementById("nav");
    const pills = Array.from(document.querySelectorAll(".nav-pill"));
    const sections = pills
      .map((p) => document.getElementById(p.dataset.section))
      .filter(Boolean);

    if (!nav || sections.length === 0) return;

    // Reveal nav after scrolling past ~60% of the hero
    const hero = document.querySelector(".hero");
    const revealAt = hero ? hero.offsetHeight * 0.6 : 200;
    function onScroll() {
      if (window.scrollY > revealAt) {
        nav.classList.add("visible");
      } else {
        nav.classList.remove("visible");
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Scroll-spy via IntersectionObserver
    if ("IntersectionObserver" in window) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              pills.forEach((p) =>
                p.classList.toggle("active", p.dataset.section === id)
              );
            }
          });
        },
        { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
      );
      sections.forEach((s) => spy.observe(s));
    }
  });
})();
