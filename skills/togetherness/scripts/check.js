#!/usr/bin/env node
// Validates a generated (or template) site folder.
// Usage: node check.js <site-dir> [--template]   (--template tolerates {{PLACEHOLDERS}} and empty media)
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const dir = path.resolve(process.argv[2] || ".");
const isTemplate = process.argv.includes("--template");
const problems = [], warnings = [];
const read = (p) => fs.readFileSync(path.join(dir, p), "utf8");

for (const f of ["index.html", "css/style.css", "js/data.js", "js/timeline.js", "js/nav.js"]) {
  if (!fs.existsSync(path.join(dir, f))) problems.push("missing " + f);
}
if (problems.length) done();

if (!isTemplate) {
  for (const f of ["index.html", "js/data.js"]) {
    const left = read(f).match(/\{\{\w+\}\}/g);
    if (left) problems.push(f + " still has placeholders: " + [...new Set(left)].join(", "));
  }
}

let data;
try {
  const sandbox = {};
  vm.runInNewContext(read("js/data.js") + "\n;this.__d = SITE_DATA;", sandbox);
  data = sandbox.__d;
} catch (e) { problems.push("js/data.js does not parse: " + e.message); done(); }

for (const k of ["meta", "timeline", "aboutPartner", "futurePills", "gallery"]) {
  if (!data[k]) problems.push("SITE_DATA." + k + " is missing");
}
if (data.timeline && data.timeline.length < 3) warnings.push("timeline has fewer than 3 entries");

// games (optional)
const g = data.games;
if (g && g.quiz) {
  (g.quiz.questions || []).forEach((q, n) => {
    const tag = "quiz question " + (n + 1);
    if (!q.q) problems.push(tag + " has no text");
    if (!Array.isArray(q.options) || q.options.length < 2) problems.push(tag + " needs at least 2 options");
    else if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) problems.push(tag + " answer index is out of range");
    if (!isTemplate && /placeholder|^option [a-d]$/i.test(JSON.stringify(q))) warnings.push(tag + " still has placeholder text");
  });
  if (!(g.quiz.questions || []).length) warnings.push("games.quiz has no questions (the quiz will be hidden)");
}
if (g && g.match) {
  const pairs = g.match.pairs || [];
  if (pairs.length < 2) warnings.push("games.match needs at least 2 pairs (the game will be hidden)");
  if (pairs.length > 8) warnings.push("games.match uses only the first 8 pairs");
  pairs.forEach((p) => {
    if (p.src && !/^https?:/i.test(p.src)) {
      const f = path.join(dir, p.src);
      if (!fs.existsSync(f)) problems.push("match image not found: " + p.src);
      else if (fs.statSync(f).size > 307200) warnings.push(p.src + " is over 300 KB; resize for the match game");
    }
  });
  if (!isTemplate && /^placeholder/i.test(g.match.win || "")) warnings.push("games.match.win still has placeholder text");
}

// layout + chapters
const layout = (data.meta && data.meta.layout) || "story";
if (["story", "chapters"].indexOf(layout) === -1) problems.push('meta.layout must be "story" or "chapters" (got "' + layout + '")');
const chapterMedia = [];
if (layout === "chapters") {
  const ch = data.chapters;
  if (!ch || !Array.isArray(ch.order) || !ch.order.length) problems.push("meta.layout is chapters but SITE_DATA.chapters.order is empty");
  else {
    ch.order.forEach((k) => {
      const c = ch.items && ch.items[k];
      if (!c) { problems.push('chapters.order lists "' + k + '" but chapters.items has no such chapter'); return; }
      if (!c.mood || !c.mood.label) warnings.push('chapter "' + k + '" has no mood label for the landing page');
      (c.items || []).forEach((it) => {
        chapterMedia.push(it);
        if (!isTemplate && it.src && !it.caption) warnings.push("chapter photo without caption: " + it.src);
      });
      if (!isTemplate && (c.items || []).some((it) => /^placeholder/i.test(it.caption || ""))) warnings.push('chapter "' + k + '" has placeholder caption(s)');
    });
    if (!isTemplate && chapterMedia.filter((m) => m.src).length < 12) warnings.push("chapters layout works best with 12+ photos; only " + chapterMedia.filter((m) => m.src).length + " set");
  }
}

// games: this-or-that, guess-the-year, wheel
if (g && g.thisOrThat) {
  (g.thisOrThat.questions || []).forEach((q, n) => {
    const tag = "thisOrThat question " + (n + 1);
    if (!q.q) problems.push(tag + " has no text");
    if (["sender", "partner", "both"].indexOf(q.answer) === -1) problems.push(tag + ' answer must be "sender", "partner" or "both"');
    if (!isTemplate && /placeholder/i.test(JSON.stringify(q))) warnings.push(tag + " still has placeholder text");
  });
  if (!(g.thisOrThat.questions || []).length) warnings.push("games.thisOrThat has no questions (hidden)");
}
const yearMedia = [];
if (g && g.guessYear) {
  (g.guessYear.rounds || []).forEach((r, n) => {
    const tag = "guessYear round " + (n + 1);
    if (!Array.isArray(r.options) || r.options.length < 2) problems.push(tag + " needs at least 2 options");
    else if (r.options.map(String).indexOf(String(r.year)) === -1) problems.push(tag + " year " + r.year + " is not one of its options");
    if (!isTemplate && !r.src) warnings.push(tag + " has no photo yet");
    else if (r.src) yearMedia.push({ type: "photo", src: r.src, alt: r.alt || r.hint || "" });
    if (!isTemplate && /placeholder/i.test(JSON.stringify(r))) warnings.push(tag + " still has placeholder text");
  });
}
if (g && g.wheel) {
  const rw = g.wheel.rewards || [];
  if (rw.length < 3) warnings.push("games.wheel needs at least 3 rewards (hidden)");
  if (rw.length > 10) warnings.push("games.wheel uses only the first 10 rewards");
  if (rw.length && rw.every((r) => r.spinAgain)) problems.push("games.wheel needs at least one real (non spin-again) reward");
  rw.forEach((r, n) => {
    if (!r.label || !r.reward) problems.push("wheel reward " + (n + 1) + " needs both label and reward");
    if (!isTemplate && /placeholder/i.test(r.reward || "")) warnings.push("wheel reward " + (n + 1) + " still has placeholder text; only promise what you will deliver");
  });
}

const media = [...(data.timeline || []).map((e) => e.media), ...(data.gallery || []), ...chapterMedia, ...yearMedia].filter(Boolean);
let filled = 0;
for (const m of media) {
  for (const key of ["src", "poster"]) {
    const v = m[key];
    if (!v) continue;
    if (key === "src") filled++;
    if (/^https?:\/\//i.test(v)) { warnings.push("remote media (may break or leak): " + v); continue; }
    const p = path.join(dir, v);
    if (!fs.existsSync(p)) { problems.push("media not found: " + v); continue; }
    const mb = fs.statSync(p).size / 1048576;
    const limit = m.type === "video" && key === "src" ? 25 : 1.5;
    if (mb > limit) warnings.push(v + " is " + mb.toFixed(1) + " MB (limit ~" + limit + " MB); compress for mobile");
  }
  if (m.src && m.type === "photo" && !m.alt) warnings.push("photo missing alt text: " + m.src);
}
if (!isTemplate && filled === 0) warnings.push("no media added yet; the site shows placeholders");
if (!isTemplate) {
  for (const e of data.timeline || []) if (/^placeholder/i.test(e.text)) { warnings.push("timeline placeholder text left: \"" + e.title + "\""); }
  for (const e of data.aboutPartner || []) if (/^placeholder/i.test(e.text)) { warnings.push("aboutPartner placeholder text left"); break; }
}
done();

function done() {
  warnings.forEach((w) => console.log("WARN  " + w));
  problems.forEach((p) => console.log("ERROR " + p));
  console.log(problems.length ? "FAILED" : "OK" + (warnings.length ? " (with warnings)" : ""));
  process.exit(problems.length ? 1 : 0);
}
