/* =========================================================
   Renders SITE_DATA into the page, handles scroll-reveal
   animations and the photo/video lightbox.
========================================================= */

(function () {
  "use strict";

  // -------- helpers --------
  function el(tag, className, html) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (html !== undefined) node.innerHTML = html;
    return node;
  }

  function renderMedia(media, { withPlayButton = false } = {}) {
    const wrap = el("div", "media-placeholder");
    if (media && media.src) {
      if (media.type === "video") {
        const video = document.createElement("video");
        video.src = media.src;
        if (media.poster) video.poster = media.poster;
        video.muted = true;
        video.playsInline = true;
        video.preload = "metadata";
        wrap.replaceWith(video);
        return video;
      } else {
        const img = document.createElement("img");
        img.src = media.src;
        img.alt = media.alt || "";
        img.loading = "lazy";
        wrap.replaceWith(img);
        return img;
      }
    }
    // Placeholder state (no src yet)
    wrap.textContent = media && media.type === "video" ? "video placeholder" : "photo placeholder";
    return wrap;
  }

  // -------- Act I: timeline --------
  function renderTimeline() {
    const list = document.getElementById("timeline-list");
    if (!list) return;

    SITE_DATA.timeline.forEach((entry) => {
      const li = el("li", "tl-entry");

      const spine = el("div", "tl-spine");
      spine.setAttribute("aria-hidden", "true");
      spine.appendChild(el("div", "tl-dot"));
      spine.appendChild(el("div", "tl-thread"));

      const bodyWrap = el("div", "tl-body-wrap");
      bodyWrap.appendChild(el("p", "tl-date", entry.date));

      const mediaBox = el("div", "tl-media");
      mediaBox.setAttribute("role", "button");
      mediaBox.setAttribute("tabindex", "0");
      mediaBox.setAttribute("aria-label", "Open " + (entry.title || "memory"));
      const mediaEl = renderMedia(entry.media);
      mediaBox.appendChild(mediaEl);

      if (entry.media && entry.media.type === "video") {
        const playBtn = el(
          "div",
          "tl-play-btn",
          '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>'
        );
        playBtn.setAttribute("aria-hidden", "true");
        mediaBox.appendChild(playBtn);
      }

      mediaBox.addEventListener("click", () => openLightbox(entry.media));
      mediaBox.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(entry.media);
        }
      });

      bodyWrap.appendChild(mediaBox);
      bodyWrap.appendChild(el("h2", "tl-title", entry.title));
      bodyWrap.appendChild(el("p", "tl-text", entry.text));

      li.appendChild(spine);
      li.appendChild(bodyWrap);
      list.appendChild(li);
    });
  }

  // -------- Act II: about them --------
  function renderAbout() {
    const list = document.getElementById("about-list");
    if (!list) return;

    (SITE_DATA.aboutPartner || []).forEach((item, i) => {
      const li = el("li", "about-item");
      const num = el("span", "about-num", String(i + 1).padStart(2, "0"));
      num.setAttribute("aria-hidden", "true");
      const text = el("p", "about-text", item.text);
      li.appendChild(num);
      li.appendChild(text);
      list.appendChild(li);
    });
  }

  // -------- Act III: future pills + letter --------
  function renderFuture() {
    const pillList = document.getElementById("future-pills");
    if (pillList) {
      SITE_DATA.futurePills.forEach((p) => {
        pillList.appendChild(el("li", "future-pill", p));
      });
    }
    const letterText = document.getElementById("future-letter-text");
    if (letterText && SITE_DATA.futureLetter) {
      letterText.textContent = SITE_DATA.futureLetter;
    }
  }

  // -------- Gallery --------
  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    if (!grid) return;

    SITE_DATA.gallery.forEach((item) => {
      const cell = el("div", "gallery-item");
      cell.setAttribute("role", "button");
      cell.setAttribute("tabindex", "0");
      cell.setAttribute("aria-label", "Open photo");
      cell.appendChild(renderMedia(item));
      cell.addEventListener("click", () => openLightbox(item));
      cell.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(item);
        }
      });
      grid.appendChild(cell);
    });
  }

  // -------- Lightbox --------
  function openLightbox(media) {
    if (!media || !media.src) return; // nothing to show yet (placeholder)
    const lightbox = document.getElementById("lightbox");
    const content = document.getElementById("lightbox-content");
    content.innerHTML = "";

    if (media.type === "video") {
      const video = document.createElement("video");
      video.src = media.src;
      video.controls = true;
      video.autoplay = true;
      content.appendChild(video);
    } else {
      const img = document.createElement("img");
      img.src = media.src;
      img.alt = media.alt || "";
      content.appendChild(img);
    }

    lightbox.hidden = false;
    document.getElementById("lightbox-close").focus();
  }

  function closeLightbox() {
    const lightbox = document.getElementById("lightbox");
    const content = document.getElementById("lightbox-content");
    lightbox.hidden = true;
    content.innerHTML = "";
  }

  function initLightbox() {
    document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
    document.getElementById("lightbox").addEventListener("click", (e) => {
      if (e.target.id === "lightbox") closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });
  }

  // -------- Scroll reveal --------
  function initScrollReveal() {
    const targets = document.querySelectorAll(".tl-body-wrap, .about-item");
    if (!("IntersectionObserver" in window) || targets.length === 0) {
      targets.forEach((t) => t.classList.add("in-view"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    targets.forEach((t) => observer.observe(t));
  }

  // Shared with chapters.js
  window.TogethernessUI = { renderMedia: renderMedia, openLightbox: openLightbox, el: el };

  // -------- Meta: names, titles, occasion --------
  function applyMeta() {
    const meta = SITE_DATA.meta || {};
    if (meta.pageTitle) document.title = meta.pageTitle;
    document.querySelectorAll("[data-meta]").forEach((node) => {
      const value = meta[node.dataset.meta];
      if (value) node.innerHTML = value;
    });
  }

  // -------- Init --------
  document.addEventListener("DOMContentLoaded", () => {
    applyMeta();
    renderTimeline();
    renderAbout();
    renderFuture();
    renderGallery();
    initLightbox();
    initScrollReveal();
  });
})();
