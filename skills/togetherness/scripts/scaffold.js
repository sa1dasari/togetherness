#!/usr/bin/env node
// Copies the template to <dest> and fills the {{PLACEHOLDERS}} safely.
// Usage: node scaffold.js <dest> --partner "Name" --sender "Name" --date "August 17" --message "happy birthday"
"use strict";
const fs = require("fs");
const path = require("path");

const args = {};
for (let i = 2; i < process.argv.length; i++) {
  const a = process.argv[i];
  if (a.startsWith("--")) args[a.slice(2)] = process.argv[++i];
  else if (!args._) args._ = a;
}
const need = ["partner", "sender", "date", "message"];
const missing = need.filter((k) => !args[k]);
if (!args._ || missing.length) {
  console.error("Usage: scaffold.js <dest> --partner N --sender N --date D --message M\nMissing: " + (missing.join(", ") || "dest"));
  process.exit(2);
}
const dest = path.resolve(args._);
if (fs.existsSync(dest) && fs.readdirSync(dest).length) {
  console.error("Refusing to overwrite non-empty folder: " + dest);
  process.exit(1);
}
const src = path.join(__dirname, "..", "template");

const htmlEsc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// Value goes inside a JS double-quoted string that is later assigned via innerHTML.
const jsStr = (s) => JSON.stringify(htmlEsc(s)).slice(1, -1);
const subs = {
  PARTNER: [htmlEsc(args.partner), jsStr(args.partner)],
  SENDER: [htmlEsc(args.sender), jsStr(args.sender)],
  OCCASION_DATE: [htmlEsc(args.date), jsStr(args.date)],
  OCCASION_MESSAGE: [htmlEsc(args.message), jsStr(args.message)],
};

function copy(from, to) {
  fs.mkdirSync(to, { recursive: true });
  for (const e of fs.readdirSync(from, { withFileTypes: true })) {
    const f = path.join(from, e.name), t = path.join(to, e.name);
    if (e.isDirectory()) copy(f, t);
    else if (/\.(html|js)$/.test(e.name)) {
      const idx = e.name.endsWith(".html") ? 0 : 1;
      let text = fs.readFileSync(f, "utf8");
      text = text.replace(/\{\{(\w+)\}\}/g, (m, k) => (subs[k] ? subs[k][idx] : m));
      fs.writeFileSync(t, text);
    } else fs.copyFileSync(f, t);
  }
}
copy(src, dest);
fs.mkdirSync(path.join(dest, "assets", "photos"), { recursive: true });
fs.mkdirSync(path.join(dest, "assets", "videos"), { recursive: true });
console.log("Created " + dest);
