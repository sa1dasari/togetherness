/* =========================================================
   Games: quiz, memory match, this-or-that, guess-the-year, spin-the-wheel.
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


  // ---------------- shared helpers for the newer games ----------------
  function pickMsg(results, score, total) {
    const r = results || {};
    const ratio = score / total;
    const tpl = ratio >= 0.8 ? r.high : ratio >= 0.4 ? r.mid : r.low;
    return (tpl || "{score}/{total}").replace("{score}", score).replace("{total}", total);
  }
  function progressBar() {
    const wrap = el("div", "game-progress");
    const bar = el("div", "game-progress-bar");
    wrap.appendChild(bar);
    wrap.set = (frac) => { bar.style.width = Math.round(frac * 100) + "%"; };
    return wrap;
  }
  function metaOf() { return (typeof SITE_DATA !== "undefined" && SITE_DATA.meta) || {}; }

  // ---------------- This or that ----------------
  function initThisOrThat(cfg) {
    const root = document.getElementById("tot-body");
    const qs = (cfg.questions || []).filter(
      (x) => x && x.q && ["sender", "partner", "both"].indexOf(x.answer) !== -1
    );
    if (!root || qs.length === 0) return false;
    const labels = cfg.labels || {};
    const sender = metaOf().senderName || "me";
    const label = { sender: labels.sender || "definitely " + sender, partner: labels.partner || "definitely me" };
    let i = 0, score = 0;

    function show() {
      root.innerHTML = "";
      const q = qs[i];
      const bar = progressBar(); bar.set(i / qs.length);
      root.appendChild(bar);
      root.appendChild(el("p", "quiz-progress", "question " + (i + 1) + " of " + qs.length));
      root.appendChild(el("p", "quiz-q", q.q));
      const opts = el("div", "tot-options");
      const fb = el("p", "quiz-reveal");
      const next = el("button", "game-btn", i === qs.length - 1 ? "see results" : "next");
      next.type = "button"; next.hidden = true;
      ["sender", "partner"].forEach((who) => {
        const b = el("button", "quiz-option", label[who]);
        b.type = "button"; b.dataset.who = who;
        b.addEventListener("click", () => {
          if (opts.dataset.done) return;
          opts.dataset.done = "1";
          const right = who === q.answer || q.answer === "both";
          if (right) score++;
          b.classList.add(right ? "is-right" : "is-wrong");
          if (!right) Array.from(opts.children).forEach((c) => { if (c.dataset.who === q.answer) c.classList.add("is-right"); });
          Array.from(opts.children).forEach((c) => (c.disabled = true));
          fb.textContent = (right ? "✅ " : "😬 ") + ((right ? q.right : q.wrong) || "");
          next.hidden = false; next.focus();
        });
        opts.appendChild(b);
      });
      next.addEventListener("click", () => { i++; i < qs.length ? show() : finish(); });
      root.append(opts, fb, next);
    }
    function finish() {
      root.innerHTML = "";
      const bar = progressBar(); bar.set(1); root.appendChild(bar);
      root.appendChild(el("p", "quiz-score", score + " / " + qs.length));
      root.appendChild(el("p", "quiz-result", pickMsg(cfg.results, score, qs.length)));
      const again = el("button", "game-btn", "play again"); again.type = "button";
      again.addEventListener("click", () => { i = 0; score = 0; show(); });
      root.appendChild(again);
    }
    show();
    return true;
  }

  // ---------------- Guess the year ----------------
  function initGuessYear(cfg) {
    const root = document.getElementById("year-body");
    const rounds = (cfg.rounds || []).filter(
      (r) => r && r.year && Array.isArray(r.options) && r.options.length >= 2 && r.options.map(String).indexOf(String(r.year)) !== -1
    );
    if (!root || rounds.length === 0) return false;
    let i = 0, score = 0;

    function show() {
      root.innerHTML = "";
      const r = rounds[i];
      const bar = progressBar(); bar.set(i / rounds.length); root.appendChild(bar);
      root.appendChild(el("p", "quiz-progress", "photo " + (i + 1) + " of " + rounds.length));
      if (r.src) {
        const img = document.createElement("img");
        img.className = "year-photo"; img.src = r.src; img.alt = r.alt || r.hint || "";
        root.appendChild(img);
      } else root.appendChild(el("div", "year-photo media-placeholder", "photo placeholder"));
      if (r.hint) root.appendChild(el("p", "year-hint", r.hint));
      const opts = el("div", "year-options");
      const fb = el("p", "quiz-reveal");
      const next = el("button", "game-btn", i === rounds.length - 1 ? "see results" : "next photo");
      next.type = "button"; next.hidden = true;
      r.options.forEach((yr) => {
        const b = el("button", "quiz-option", String(yr)); b.type = "button";
        b.addEventListener("click", () => {
          if (opts.dataset.done) return;
          opts.dataset.done = "1";
          const right = String(yr) === String(r.year);
          if (right) score++;
          Array.from(opts.children).forEach((c) => {
            c.disabled = true;
            if (c.textContent === String(r.year)) c.classList.add("is-right");
          });
          if (!right) b.classList.add("is-wrong");
          fb.textContent = (right ? "✅ " : "😬 ") + ((right ? r.right : r.wrong) || "");
          next.hidden = false; next.focus();
        });
        opts.appendChild(b);
      });
      next.addEventListener("click", () => { i++; i < rounds.length ? show() : finish(); });
      root.append(opts, fb, next);
    }
    function finish() {
      root.innerHTML = "";
      const bar = progressBar(); bar.set(1); root.appendChild(bar);
      root.appendChild(el("p", "quiz-score", score + " / " + rounds.length));
      root.appendChild(el("p", "quiz-result", pickMsg(cfg.results, score, rounds.length)));
      const again = el("button", "game-btn", "play again"); again.type = "button";
      again.addEventListener("click", () => { i = 0; score = 0; show(); });
      root.appendChild(again);
    }
    show();
    return true;
  }

  // ---------------- Spin the wheel ----------------
  const WHEEL_COLORS = ["#C16A5E", "#E8956D", "#A8857A", "#D4622A", "#7A4A42", "#D46280", "#B98C82", "#9C5B4F"];

  function initWheel(cfg) {
    const root = document.getElementById("wheel-body");
    const rewards = (cfg.rewards || []).filter((r) => r && r.label && r.reward).slice(0, 10);
    if (!root || rewards.length < 3 || rewards.every((r) => r.spinAgain)) return false;

    const slug = (metaOf().partnerName || "x").toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const KEY = "togetherness_wheel_" + slug;
    const store = {
      get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
      set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
      del(k) { try { localStorage.removeItem(k); } catch (e) {} }
    };
    const total = rewards.length, arc = (2 * Math.PI) / total;
    let angle = 0, spinning = false;
    const colorOf = (r, i) => r.color || WHEEL_COLORS[i % WHEEL_COLORS.length];

    const canvas = document.createElement("canvas");
    canvas.width = 360; canvas.height = 360; canvas.className = "wheel-canvas";
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", "a prize wheel with " + total + " rewards");
    const ctx = canvas.getContext("2d");

    function draw() {
      const c = canvas.width / 2, rad = c - 6;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      rewards.forEach((r, i) => {
        const a0 = angle + i * arc;
        ctx.beginPath(); ctx.moveTo(c, c); ctx.arc(c, c, rad, a0, a0 + arc); ctx.closePath();
        ctx.fillStyle = colorOf(r, i); ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,.3)"; ctx.lineWidth = 2; ctx.stroke();
        ctx.save(); ctx.translate(c, c); ctx.rotate(a0 + arc / 2);
        ctx.textAlign = "right"; ctx.fillStyle = "#fff"; ctx.font = "bold 14px Inter, system-ui, sans-serif";
        ctx.fillText((r.emoji ? r.emoji + " " : "") + r.label, rad - 12, 5, rad - 60);
        ctx.restore();
      });
      ctx.beginPath(); ctx.arc(c, c, 26, 0, 2 * Math.PI); ctx.fillStyle = "#FBF6F0"; ctx.fill();
    }
    const winnerAt = (a) => {
      const n = (((-a - Math.PI / 2) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
      return rewards[Math.floor(n / arc) % total];
    };

    function showResult(r) {
      root.innerHTML = "";
      root.appendChild(el("p", "wheel-emoji", r.emoji || "🎁"));
      root.appendChild(el("p", "wheel-win-title", r.label));
      root.appendChild(el("p", "quiz-result", r.reward));
      const list = el("div", "wheel-all");
      rewards.forEach((x) => {
        if (x.spinAgain) return;
        const row = el("div", "wheel-row" + (x === r ? " is-winner" : ""));
        row.appendChild(el("span", "wheel-row-emoji", x.emoji || "•"));
        const body = el("div", "wheel-row-body");
        body.appendChild(el("strong", "", x.label + (x === r ? "  ·  you got this" : "")));
        body.appendChild(el("span", "", x.reward));
        row.appendChild(body); list.appendChild(row);
      });
      root.appendChild(el("p", "game-status", "all the options"));
      root.appendChild(list);
      if (cfg.allowRetry !== false && store.get(KEY + "_retried") !== "1") {
        const retry = el("button", "game-btn game-btn--ghost", "not happy? one retry"); retry.type = "button";
        const box = el("div", "wheel-confirm"); box.hidden = true;
        box.appendChild(el("p", "", "this is the last spin and it replaces your reward. sure?"));
        const yes = el("button", "game-btn", "yes, spin again"); yes.type = "button";
        const no = el("button", "game-btn game-btn--ghost", "keep it"); no.type = "button";
        box.append(yes, no);
        retry.addEventListener("click", () => { retry.hidden = true; box.hidden = false; });
        no.addEventListener("click", () => { box.hidden = true; retry.hidden = false; });
        yes.addEventListener("click", () => { store.set(KEY + "_retried", "1"); store.del(KEY); showWheel("last spin. no more chances after this."); });
        root.append(retry, box);
      }
    }

    function showWheel(hint) {
      root.innerHTML = "";
      root.appendChild(canvas);
      const pointer = el("div", "wheel-pointer"); pointer.setAttribute("aria-hidden", "true");
      const stage = el("div", "wheel-stage"); stage.append(canvas, pointer);
      root.innerHTML = ""; root.appendChild(stage);
      const status = el("p", "game-status", hint || cfg.hint || "give it a spin");
      const btn = el("button", "game-btn", "spin"); btn.type = "button";
      btn.addEventListener("click", () => {
        if (spinning) return;
        spinning = true; btn.disabled = true; status.textContent = "spinning…";
        const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
        const total = (6 + Math.floor(Math.random() * 4)) * 2 * Math.PI + Math.random() * 2 * Math.PI;
        const dur = reduce ? 50 : 4000 + Math.random() * 1000;
        const t0 = performance.now(), a0 = angle;
        (function tick(now) {
          const p = Math.min((now - t0) / dur, 1);
          angle = a0 + total * (1 - Math.pow(1 - p, 4));
          draw();
          if (p < 1) return requestAnimationFrame(tick);
          spinning = false;
          const w = winnerAt(angle);
          if (w.spinAgain) { status.textContent = "🔄 " + w.reward; btn.disabled = false; return; }
          store.set(KEY, w.label);
          setTimeout(() => showResult(w), 400);
        })(t0);
      });
      root.append(status, btn);
      draw();
    }

    const saved = store.get(KEY);
    const prior = saved && rewards.filter((r) => r.label === saved && !r.spinAgain)[0];
    prior ? showResult(prior) : showWheel();
    return true;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const section = document.getElementById("play");
    const g = (typeof SITE_DATA !== "undefined" && SITE_DATA.games) || null;
    let any = false;
    if (g && g.quiz && initQuiz(g.quiz)) { document.getElementById("game-quiz").hidden = false; any = true; }
    if (g && g.match && initMatch(g.match)) { document.getElementById("game-match").hidden = false; any = true; }
    if (g && g.thisOrThat && initThisOrThat(g.thisOrThat)) { document.getElementById("game-tot").hidden = false; any = true; }
    if (g && g.guessYear && initGuessYear(g.guessYear)) { document.getElementById("game-year").hidden = false; any = true; }
    if (g && g.wheel && initWheel(g.wheel)) { document.getElementById("game-wheel").hidden = false; any = true; }
    if (section) section.hidden = !any;
    if (!any) document.querySelectorAll("[data-games-only]").forEach((n) => n.remove());
  });
})();
