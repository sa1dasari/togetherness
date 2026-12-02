/* =========================================================
   Games: "how well do you know me" quiz + memory match.
   Reads SITE_DATA.games. All text is set with textContent
   (no HTML), so content can't inject markup.
========================================================= */

(function () {
  "use strict";

  function el(tag, className, text) {
    const n = document.createElement(tag);
    if (className) n.className = className;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  // ---------------- Quiz ----------------
  function initQuiz(cfg) {
    const root = document.getElementById("quiz-body");
    const qs = (cfg.questions || []).filter(
      (x) => x && x.q && Array.isArray(x.options) && x.options.length >= 2 &&
             Number.isInteger(x.answer) && x.answer >= 0 && x.answer < x.options.length
    );
    if (!root || qs.length === 0) return false;

    let i = 0, score = 0;

    function show() {
      root.innerHTML = "";
      const q = qs[i];
      root.appendChild(el("p", "quiz-progress", "question " + (i + 1) + " of " + qs.length));
      root.appendChild(el("p", "quiz-q", q.q));

      const opts = el("div", "quiz-options");
      const reveal = el("p", "quiz-reveal");
      const next = el("button", "game-btn", i === qs.length - 1 ? "see result" : "next");
      next.type = "button";
      next.hidden = true;

      q.options.forEach((label, idx) => {
        const b = el("button", "quiz-option", label);
        b.type = "button";
        b.addEventListener("click", () => {
          if (opts.dataset.done) return;
          opts.dataset.done = "1";
          const right = idx === q.answer;
          if (right) score++;
          b.classList.add(right ? "is-right" : "is-wrong");
          opts.children[q.answer].classList.add("is-right");
          Array.from(opts.children).forEach((c) => (c.disabled = true));
          reveal.textContent = (right ? "yes! " : "not quite. ") + (q.reveal || "");
          next.hidden = false;
          next.focus();
        });
        opts.appendChild(b);
      });

      next.addEventListener("click", () => {
        i++;
        i < qs.length ? show() : finish();
      });
      root.append(opts, reveal, next);
    }

    function finish() {
      root.innerHTML = "";
      const r = cfg.results || {};
      const ratio = score / qs.length;
      const tpl = ratio >= 0.8 ? r.high : ratio >= 0.4 ? r.mid : r.low;
      const msg = (tpl || "{score}/{total}").replace("{score}", score).replace("{total}", qs.length);
      root.appendChild(el("p", "quiz-score", score + " / " + qs.length));
      root.appendChild(el("p", "quiz-result", msg));
      const again = el("button", "game-btn", "play again");
      again.type = "button";
      again.addEventListener("click", () => { i = 0; score = 0; show(); });
      root.appendChild(again);
    }

    show();
    return true;
  }

  // ---------------- Memory match ----------------
  function shuffle(a) {
    for (let k = a.length - 1; k > 0; k--) {
      const j = Math.floor(Math.random() * (k + 1));
      [a[k], a[j]] = [a[j], a[k]];
    }
    return a;
  }

  function initMatch(cfg) {
    const grid = document.getElementById("match-grid");
    const status = document.getElementById("match-status");
    const pairs = (cfg.pairs || []).filter((p) => p && (p.src || p.label)).slice(0, 8);
    if (!grid || pairs.length < 2) return false;

    let first = null, lock = false, matched = 0, moves = 0;

    function build() {
      grid.innerHTML = "";
      first = null; lock = false; matched = 0; moves = 0;
      status.textContent = "find the pairs";
      const deck = shuffle(pairs.flatMap((p, id) => [{ p, id }, { p, id }]));
      deck.forEach((card) => {
        const b = el("button", "match-card");
        b.type = "button";
        b.dataset.id = card.id;
        b.setAttribute("aria-label", "hidden card");
        const inner = el("span", "match-face");
        if (card.p.src) {
          const img = document.createElement("img");
          img.src = card.p.src; img.alt = card.p.alt || ""; img.draggable = false;
          inner.appendChild(img);
        } else inner.textContent = card.p.label;
        b.appendChild(inner);
        b.addEventListener("click", () => flip(b));
        grid.appendChild(b);
      });
    }

    function flip(b) {
      if (lock || b.classList.contains("is-open") || b.classList.contains("is-matched")) return;
      b.classList.add("is-open");
      b.setAttribute("aria-label", "card");
      if (!first) { first = b; return; }
      moves++;
      if (first.dataset.id === b.dataset.id) {
        first.classList.add("is-matched"); b.classList.add("is-matched");
        first = null; matched++;
        status.textContent = matched + " of " + pairs.length + " pairs";
        if (matched === pairs.length) {
          status.textContent = (cfg.win || "all matched!") + " (" + moves + " moves)";
          const again = el("button", "game-btn", "play again");
          again.type = "button";
          again.addEventListener("click", build);
          grid.appendChild(again);
        }
      } else {
        lock = true;
        const a = first; first = null;
        setTimeout(() => {
          a.classList.remove("is-open"); b.classList.remove("is-open");
          a.setAttribute("aria-label", "hidden card"); b.setAttribute("aria-label", "hidden card");
          lock = false;
        }, 800);
      }
    }

    build();
    return true;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const section = document.getElementById("play");
    const g = (typeof SITE_DATA !== "undefined" && SITE_DATA.games) || null;
    let any = false;
    if (g && g.quiz && initQuiz(g.quiz)) { document.getElementById("game-quiz").hidden = false; any = true; }
    if (g && g.match && initMatch(g.match)) { document.getElementById("game-match").hidden = false; any = true; }
    if (section) section.hidden = !any;
    if (!any) document.querySelectorAll("[data-games-only]").forEach((n) => n.remove());
  });
})();
