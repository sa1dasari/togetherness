/* =========================================================
   ALL SITE CONTENT LIVES HERE.
   Edit this file to add your real photos, videos, and stories.
   No HTML/CSS knowledge needed past this point.
========================================================= */

const SITE_DATA = {

  // ---------------------------------------------------------
  // META — names, titles, and the occasion. Any field left out
  // falls back to the default text already in index.html.
  // HTML (like <br>) is allowed in the headline fields.
  // ---------------------------------------------------------
  meta: {
    partnerName: "{{PARTNER}}",
    senderName: "{{SENDER}}",
    pageTitle: "For {{PARTNER}}",
    heroEyebrow: "for you, always",
    heroTitle: "our story,<br>&amp; everything after",
    heroSub: "a story worth keeping",
    navClosing: "celebrate",
    aboutTitle: "things I know about you",
    aboutSubtitle: "(that you probably wish I didn't)",
    futureTitle: "things I want to do with you",
    futureSub: "not a list of plans. just things I think about when I think about us.",
    closingDate: "{{OCCASION_DATE}}",
    closingMessage: "{{OCCASION_MESSAGE}},<br>{{PARTNER}}",
    closingSignoff: "with love, always — {{SENDER}}"
  },

  // ---------------------------------------------------------
  // ACT I — TIMELINE (aim for ~10 entries)
  // media.type: "photo" | "video"
  // media.src: path like "assets/photos/first-date.jpg"
  // For videos, also set media.poster (a still frame to show before play)
  // ---------------------------------------------------------
  timeline: [
    {
      date: "the beginning",
      title: "the night we met",
      text: "Placeholder — write the real story here. Be specific: a place, a smell, a thing they said, the song playing. Specific beats sweeping every time.",
      media: { type: "photo", src: "", alt: "" }
    },
    {
      date: "a few weeks later",
      title: "the first real conversation",
      text: "Placeholder — the moment it stopped being casual.",
      media: { type: "photo", src: "", alt: "" }
    },
    {
      date: "month 2",
      title: "an ordinary tuesday",
      text: "Placeholder — small moments land harder than big ones. Don't skip these.",
      media: { type: "photo", src: "", alt: "" }
    },
    {
      date: "first trip",
      title: "somewhere new, together",
      text: "Placeholder — the trip story.",
      media: { type: "video", src: "", poster: "", alt: "" }
    },
    {
      date: "month 6",
      title: "the fight we still laugh about",
      text: "Placeholder — okay to include something real and a little messy. It shows the relationship is lived-in, not staged.",
      media: { type: "photo", src: "", alt: "" }
    },
    {
      date: "year one",
      title: "a year, somehow",
      text: "Placeholder — reflective beat marking the first year.",
      media: { type: "photo", src: "", alt: "" }
    },
    {
      date: "year two",
      title: "meeting the families",
      text: "Placeholder — or swap for whatever your real year-two milestone was.",
      media: { type: "photo", src: "", alt: "" }
    },
    {
      date: "a hard season",
      title: "the year that tested us",
      text: "Placeholder — distance, work stress, whatever it was. Showing you made it through something hard matters more than only showing the easy parts.",
      media: { type: "photo", src: "", alt: "" }
    },
    {
      date: "year three",
      title: "the trip that mattered most",
      text: "Placeholder — your favorite shared memory from the most recent year.",
      media: { type: "video", src: "", poster: "", alt: "" }
    },
    {
      date: "recently",
      title: "right now",
      text: "Placeholder — something from the last few weeks. Closes the timeline in the present, right before Act II.",
      media: { type: "photo", src: "", alt: "" }
    }
  ],

  // ---------------------------------------------------------
  // ACT II — THINGS I KNOW ABOUT THEM (playful & funny tone)
  // Keep these short — one or two sentences each.
  // Use <strong>...</strong> to bold a word or phrase for emphasis.
  // ---------------------------------------------------------
  aboutPartner: [
    {
      text: "Placeholder — a habit of theirs, e.g. they send <strong>seventeen reels</strong> before 8am and never ask if you watched. You already know you did."
    },
    {
      text: "Placeholder — a running joke, e.g. \"I'm not hungry\" followed by <strong>half your plate</strong> disappearing."
    },
    {
      text: "Placeholder — something they do every single time. The more specific, the funnier."
    },
    {
      text: "Placeholder — replace with a real, specific, funny observation. The more specific, the funnier."
    },
    {
      text: "Placeholder — another one. Aim for 8\u201312 total."
    },
    {
      text: "Placeholder — these can be roasting them affectionately. That's the tone."
    }
  ],

  // ---------------------------------------------------------
  // ACT III — FUTURE
  // Short phrases, not full sentences. 4-6 works well.
  // ---------------------------------------------------------
  futurePills: [
    "that trip we keep postponing",
    "a home that's ours",
    "more ordinary tuesdays",
    "wherever you want to go next"
  ],

  futureLetter: "I don't know exactly what comes next. But I know I want to find out with you.",

  // ---------------------------------------------------------
  // GALLERY — extra photos that don't need a story attached
  // ---------------------------------------------------------
  gallery: [
    { type: "photo", src: "", alt: "" },
    { type: "photo", src: "", alt: "" },
    { type: "photo", src: "", alt: "" },
    { type: "photo", src: "", alt: "" },
    { type: "photo", src: "", alt: "" },
    { type: "photo", src: "", alt: "" }
  ]
};
