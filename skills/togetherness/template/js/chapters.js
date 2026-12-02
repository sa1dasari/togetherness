/* =========================================================
   Chapters layout: mood-picker landing + photo chapters.
   Active only when SITE_DATA.meta.layout === "chapters".
   Otherwise the landing/chapters containers are removed and
   the story layout (timeline, about, future) is shown.
   All text is set with textContent / data-meta (trusted meta).
========================================================= */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", () => {
    const landing = document.getElementById("landing");
    const nav = document.getElementById("chapter-nav");
    const main = document.getElementById("chapters");
    const data = typeof SITE_DATA !== "undefined" ? SITE_DATA : {};
    const cfg = data.chapters;
    const keys = cfg && Array.isArray(cfg.order) ? cfg.order.filter((k) => cfg.items && cfg.items[k]) : [];
    const on = data.meta && data.meta.layout === "chapters" && keys.length > 0;

    if (!on) {
      [landing, nav, main].forEach((n) => n && n.remove());
      return;
    }

    const UI = window.TogethernessUI || {};
    const body = document.body;
    const $ = (s) => document.querySelector(s);
    body.classList.add("layout-chapters", "at-landing");
    landing.hidden = false; main.hidden = false; nav.hidden = false;

    function node(tag, cls, text) {
      const n = document.createElement(tag);
      if (cls) n.className = cls;
      if (text !== undefined) n.textContent = text;
      return n;
    }
    function scrollToId(id) {
      const t = document.getElementById(id);
      if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    function showSite(targetId) {
      body.classList.remove("at-landing");
      if (targetId) requestAnimationFrame(() => scrollToId(targetId));
      else window.scrollTo(0, 0);
    }
    function showLanding() {
      body.classList.add("at-landing");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    // ---- targets: chapters first, then any visible games ----
    const targets = keys.map((k) => ({
      id: "chapter-" + k,
      emoji: (cfg.items[k].mood || {}).emoji || "💛",
      label: (cfg.items[k].mood || {}).label || cfg.items[k].title || k,
      sub: (cfg.items[k].mood || {}).sub || ""
    }));
    document.querySelectorAll(".game[data-mood-emoji]").forEach((g) => {
      if (g.hidden) return;
      const t = g.querySelector(".game-title");
      targets.push({ id: g.id, emoji: g.dataset.moodEmoji, label: t ? t.textContent : g.id, sub: g.dataset.moodSub || "" });
    });

    // ---- landing mood cards ----
    const grid = document.getElementById("mood-grid");
    targets.forEach((t) => {
      const b = node("button", "mood-card");
      b.type = "button"; b.setAttribute("role", "listitem");
      b.append(node("span", "mood-emoji", t.emoji), node("span", "mood-label", t.label), node("span", "mood-sub", t.sub));
      b.addEventListener("click", () => showSite(t.id));
      grid.appendChild(b);
    });
    document.getElementById("start-from-top").addEventListener("click", () => showSite(targets[0].id));

    // ---- chapter nav ----
    const home = node("button", "nav-pill nav-home", "↩ start");
    home.type = "button"; home.addEventListener("click", showLanding);
    nav.appendChild(home);
    targets.forEach((t) => {
      const a = node("button", "nav-pill", t.emoji + " " + t.label);
      a.type = "button"; a.dataset.target = t.id;
      a.addEventListener("click", () => scrollToId(t.id));
      nav.appendChild(a);
    });

    // ---- chapter sections ----
    keys.forEach((k, idx) => {
      const ch = cfg.items[k];
      const sec = node("section", "chapter");
      sec.id = "chapter-" + k;
      sec.appendChild(node("p", "section-label", "chapter " + (idx + 1)));
      sec.appendChild(node("h2", "chapter-title", ch.title || k));
      if (ch.intro) sec.appendChild(node("p", "chapter-intro", ch.intro));
      const grid2 = node("div", "chap-grid");
      (ch.items || []).forEach((item) => {
        const fig = node("figure", "chap-item");
        const box = node("div", "chap-media");
        box.setAttribute("role", "button"); box.tabIndex = 0;
        box.setAttribute("aria-label", "Open " + (item.caption || "photo"));
        if (UI.renderMedia) box.appendChild(UI.renderMedia(item));
        const open = () => UI.openLightbox && UI.openLightbox(item);
        box.addEventListener("click", open);
        box.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
        fig.appendChild(box);
        if (item.caption) fig.appendChild(node("figcaption", "chap-caption", item.caption));
        grid2.appendChild(fig);
      });
      sec.appendChild(grid2);
      const nextT = targets[idx + 1];
      if (nextT) {
        const nb = node("button", "game-btn", "next: " + nextT.label + " →");
        nb.type = "button"; nb.addEventListener("click", () => scrollToId(nextT.id));
        sec.appendChild(nb);
      }
      main.appendChild(sec);
    });

    // games live after the chapters; closing already follows in the page
    const play = document.getElementById("play");
    if (play) main.appendChild(play);

    // restart button in the closing section
    const restart = document.getElementById("restart-btn");
    if (restart) { restart.hidden = false; restart.addEventListener("click", showLanding); }

    // ---- scroll spy ----
    if ("IntersectionObserver" in window) {
      const pills = Array.from(nav.querySelectorAll("[data-target]"));
      const spy = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) pills.forEach((p) => p.classList.toggle("active", p.dataset.target === e.target.id));
        });
      }, { rootMargin: "-40% 0px -40% 0px" });
      targets.forEach((t) => { const s = document.getElementById(t.id); if (s) spy.observe(s); });
    }
  });
})();
