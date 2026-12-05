# togetherness

A Claude Code plugin that helps you build a personalized love-story website for your boyfriend, girlfriend, or partner. Claude interviews you about your relationship, writes the copy from your real details, and wires it into a polished, scroll-driven static site (no build step).

**Story layout**: hero, timeline, "things I know about you", then the games.

![Story layout: hero, timeline, about, this-or-that game and the spin-the-wheel result](docs/preview.png)

**Chapters layout**: a mood-picker landing page, captioned photo chapters, and every game as its own mood.

![Chapters layout: mood landing page, photo chapter, this-or-that, guess the year and the wheel](docs/preview-chapters.png)

<details><summary>Demo GIF: landing page, a chapter, three games and a wheel spin</summary>

![Phone demo: pick a mood, browse a chapter, play this-or-that, guess the year, spin the wheel](docs/demo.gif)

</details>

*Previews use fictional demo content and generated gradient images.*

## Install

In Claude Code:

```
/plugin marketplace add sa1dasari/togetherness
/plugin install togetherness@togetherness
```

Then ask: `/togetherness` or "make a birthday website for my girlfriend".

## What you get

- Cinematic hero, a ~10-entry memory timeline with photos/videos, a playful "things I know about you" section, a "what's next" section with a closing note, **five optional playable games** (quiz, memory match, this-or-that, guess-the-year, and a spin-the-wheel reward), a gallery, and an occasion message.
- All content in one file: `js/data.js`. Photos and videos go in `assets/`.

## Usage

After installing, ask in plain words. Claude interviews you, then builds the site in a new `for-<name>/` folder:

```text
/togetherness
make an anniversary site for my girlfriend
build a birthday website for my boyfriend, with a spin-the-wheel game
```

What happens next:

1. **Interview.** Claude asks for both names, the occasion and date, the tone, and which layout and games you want. It uses only memories you give it and never invents any.
2. **Scaffold.** `scripts/scaffold.js` copies the template and fills in names safely.
3. **Your content.** Claude writes the copy into `js/data.js` from your answers. You add photos to `assets/photos/` and videos to `assets/videos/`.
4. **Check.** `scripts/check.js` flags leftover placeholders, missing or oversized media and bad game data.
5. **Preview and ship.** Run `python3 -m http.server` inside the folder and open it on your phone. Then deploy to GitHub Pages, Netlify or Cloudflare Pages if you want. The page is public to anyone with the link.

You can also run the two scripts yourself:

```bash
node skills/togetherness/scripts/scaffold.js ./for-sam --partner "Sam" --sender "Alex" --date "June 14" --message "happy anniversary"
node skills/togetherness/scripts/check.js ./for-sam
```

## Examples

The images above are built from fictional demo content, so you can see each part:

| You say | You get |
|---|---|
| "a story site, I'd rather write than collect photos" | the **story** layout: hero, timeline, "things I know about you", a note about what's next |
| "I have loads of photos and little to write" | the **chapters** layout: a mood-picker landing page and captioned photo chapters |
| "add games" | any of: quiz, memory match, this or that, guess the year, spin the wheel |

A small taste of the data file Claude fills in (`js/data.js`):

```js
games: {
  wheel: {
    rewards: [
      { emoji: "🎬", label: "Movie night", reward: "You pick the film and every snack." },
      { emoji: "🍝", label: "I cook",      reward: "I cook whatever you want." },
      { emoji: "🔄", label: "Spin again",  reward: "Lucky you!", spinAgain: true }
    ]
  }
}
```

Only put rewards on the wheel that you will actually deliver.

## Two layouts

- `story` (default): timeline, "things I know about you", future note. Needs writing; a few photos are enough.
- `chapters`: a mood-picker landing page ("what are you in the mood for?") and captioned photo chapters. Best with 12+ photos. Set `meta.layout: "chapters"` in `data.js`, or tell Claude which you want.

## Scale and quality

- `scripts/scaffold.js` fills placeholders with correct escaping, so names with quotes or `<>` can't break or inject into the page.
- `scripts/check.js` validates a site: leftover placeholders, parseable data, missing media files, oversized media, missing alt text.
- CI (`.github/workflows/validate.yml`) validates manifests, the skill frontmatter, the template and a hostile-input scaffold test on every PR.
- Sites are `noindex` and make no network calls except Google Fonts. See `CONTRIBUTING.md` and `CHANGELOG.md`.

## Layout

```
.claude-plugin/plugin.json        plugin manifest
.claude-plugin/marketplace.json   lets anyone add this repo as a marketplace
skills/togetherness/SKILL.md      the skill (interview + fill-in workflow)
skills/togetherness/template/     the static site Claude copies and fills in
skills/togetherness/scripts/      scaffold.js and check.js
```

You can also use the template without Claude: copy `skills/togetherness/template/`, replace the `{{PLACEHOLDERS}}`, and edit `js/data.js`.

## Privacy

Everything stays local until you deploy it. If you host the site, anyone with the link can view it.
