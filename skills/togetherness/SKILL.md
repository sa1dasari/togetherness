---
name: togetherness
description: Build a personalized, scroll-driven website as a gift for a boyfriend, girlfriend, or partner (birthday, anniversary, Valentine's, apology, "just because"). Use when the user wants to make a relationship tribute site, memory timeline, or digital love letter. Interviews the user, then writes the real content into a ready-made static-site template.
---

# togetherness

Generate a static, no-build website (HTML/CSS/JS) that tells a couple's story in three acts:

- **Act I: our story**, a vertical timeline of ~10 memories, each with a photo or video.
- **Act II: things I know about you**, 8-12 short, funny, specific observations.
- **Act III: what's next**, short "things I want to do with you" pills and a closing note.
- A gallery of extra photos and a closing message for the occasion.

The template lives next to this file in `template/`. All content is in `template/js/data.js`; do not touch the CSS or HTML unless the user asks for design changes.

## Workflow

1. **Ask first, in one short batch** (skip anything the user already said):
   - Partner's name, and the sender's name
   - Occasion + date (birthday, anniversary, etc.)
   - How long they've been together; where/how they met
   - Tone: sweet, funny, or a mix (default: warm with affectionate roasting)
   - Any language/pronoun preference for their partner. Use their words; never assume gender.
2. **Copy the template** into a new folder in the user's working directory (default `./for-<partner-name>/`). Copy `template/` contents, not the folder itself:
   `cp -r "${CLAUDE_SKILL_DIR}/template/." ./for-<name>/`
3. **Fill the `{{PLACEHOLDERS}}`** in `js/data.js` and `index.html`: `{{PARTNER}}`, `{{SENDER}}`, `{{OCCASION_DATE}}`, `{{OCCASION_MESSAGE}}` (e.g. "happy birthday"). Then adjust `meta.heroTitle`, `heroEyebrow`, and `navClosing` to fit the occasion.
4. **Collect the stories.** Interview the user conversationally, a few memories at a time, for the timeline slots (first meeting, early conversations, an ordinary day, first trip, a real fight, a hard season, a recent moment). Then draw out Act II: habits, phrases, quirks, things only they would know.
5. **Write the copy** in the user's voice, from *their* details. Specific beats sweeping: keep names of places, foods, songs, and exact phrases they gave you. Never invent shared memories or facts. If the user is thin on detail for a slot, ask a follow-up or leave a clearly marked placeholder rather than fabricating.
6. **Media.** Have the user drop photos/videos in `assets/photos/` and `assets/videos/`, then set each `media.src` (and `poster` for videos). Entries with an empty `src` render as soft placeholders, so the site works before media is added. Suggest compressing large photos (~300-500 KB) and videos (<20 MB).
7. **Preview** with `python3 -m http.server 8000` from the site folder and check it at phone width (the recipient will likely open it on a phone).
8. **Ship** (optional): it's a plain static folder. Offer GitHub Pages, Netlify Drop, or Cloudflare Pages. Remind the user that anyone with the link can see it and to keep photos they would not want public off it; consider an unguessable URL or password protection.

## Writing guidance

- Timeline entries: a short date label, a lowercase title, 2-4 sentences. Include at least one imperfect, real moment.
- Act II items: 1-2 sentences, one `<strong>` phrase for emphasis, affectionate not mean.
- Future pills: 4-6 short phrases, not full sentences.
- Final note: 1-3 sentences, sincere, no clichés the user did not say themselves.

## Customising further

- Change the palette in `css/style.css` (`:root` tokens at the top).
- Section labels and headings are the `meta` fields in `data.js`; any field left out falls back to the default text in `index.html`.
- To add or remove timeline entries, add or remove objects in `timeline` in `data.js`; nothing else needs changing.
