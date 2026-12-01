# Contributing

- Keep the template dependency-free: plain HTML/CSS/JS, no build step.
- All site copy belongs in `template/js/data.js`; never hard-code names or gendered words in HTML/JS.
- Before opening a PR run:
  ```
  node skills/togetherness/scripts/check.js skills/togetherness/template --template
  ```
  CI also runs a scaffold smoke test with hostile input.
- Never commit real photos, names or stories from a personal site. `for-*/` is gitignored for that reason.
- Bump `version` in `.claude-plugin/plugin.json` and add a line to `CHANGELOG.md` for user-visible changes.
