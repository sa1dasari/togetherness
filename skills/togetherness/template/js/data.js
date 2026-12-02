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
    // "story" = timeline + about + future (needs writing, few photos are fine)
    // "chapters" = mood-picker landing + photo chapters (needs ~20+ photos with captions)
    layout: "story",
    landingEyebrow: "{{OCCASION_MESSAGE}}, {{PARTNER}}",
    landingTitle: "this is what <em>love looks like</em>",
    landingQuestion: "what are you in the mood for?",
    landingStart: "or start from the beginning",
    restartLabel: "back to the beginning ↩",
    totTitle: "this or that",
    yearTitle: "guess the year",
    wheelTitle: "spin the wheel",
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
    playTitle: "a couple of games",
    playSub: "no prizes. just bragging rights.",
    quizTitle: "how well do you know me?",
    matchTitle: "memory match",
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
  ],

  // ---------------------------------------------------------
  // CHAPTERS (only used when meta.layout is "chapters")
  // Each chapter is one mood on the landing page. Photos need real captions.
  // media: { type: "photo" | "video", src, poster?, alt? }; empty src = placeholder.
  // ---------------------------------------------------------
  chapters: {
    order: ["silly", "soft", "firsts", "adventures"],
    items: {
      silly: {
        mood: { emoji: "😂", label: "like laughing", sub: "show me the silly ones" },
        title: "the silly ones",
        items: [
          { type: "photo", src: "", alt: "", caption: "Placeholder — a funny moment, in your own words." },
          { type: "photo", src: "", alt: "", caption: "Placeholder — another one." }
        ]
      },
      soft: {
        mood: { emoji: "🥺", label: "a little soft", sub: "the tender moments" },
        title: "the soft ones",
        items: [
          { type: "photo", src: "", alt: "", caption: "Placeholder — a tender moment." },
          { type: "photo", src: "", alt: "", caption: "Placeholder — another one." }
        ]
      },
      firsts: {
        mood: { emoji: "✨", label: "nostalgic", sub: "take me back to the firsts" },
        title: "the firsts",
        items: [
          { type: "photo", src: "", alt: "", caption: "Placeholder — first date." },
          { type: "photo", src: "", alt: "", caption: "Placeholder — first trip." }
        ]
      },
      adventures: {
        mood: { emoji: "🌍", label: "adventurous", sub: "places we explored" },
        title: "adventures",
        items: [
          { type: "photo", src: "", alt: "", caption: "Placeholder — somewhere you went together." },
          { type: "video", src: "", poster: "", alt: "", caption: "Placeholder — a short clip." }
        ]
      }
    }
  },

  // ---------------------------------------------------------
  // GAMES (optional). Remove a game, or set games: null, to hide it.
  // Plain text only here (no HTML). Use REAL facts about the two of you.
  // ---------------------------------------------------------
  games: {
    // "this or that": the player picks who is more likely to ...
    // answer: "sender" | "partner" | "both". right / wrong = the line shown after.
    thisOrThat: {
      labels: { sender: "", partner: "definitely me" }, // sender label defaults to "definitely <senderName>"
      questions: [
        { q: "Placeholder — who is more likely to be late?", answer: "partner", right: "Placeholder — said with love.", wrong: "Placeholder — a playful roast." },
        { q: "Placeholder — who finishes the other's food?", answer: "sender", right: "Placeholder.", wrong: "Placeholder." },
        { q: "Placeholder — who said I love you first?", answer: "both", right: "Placeholder — honestly, neither of us knows.", wrong: "Placeholder." }
      ],
      results: {
        low: "Placeholder — {score}/{total}. Do you even know who I am?",
        mid: "Placeholder — {score}/{total}. Not bad.",
        high: "Placeholder — {score}/{total}. You know us better than I do."
      }
    },

    // "guess the year": a photo + 3-4 year buttons. year must be one of options.
    guessYear: {
      rounds: [
        { src: "", hint: "the very beginning", year: "2023", options: ["2021", "2022", "2023", "2024"], right: "Placeholder.", wrong: "Placeholder." },
        { src: "", hint: "our first trip", year: "2024", options: ["2022", "2023", "2024", "2025"], right: "Placeholder.", wrong: "Placeholder." }
      ],
      results: {
        low: "Placeholder — {score}/{total}. Time to look at more photos of us.",
        mid: "Placeholder — {score}/{total}. The memories are there, the years are fuzzy.",
        high: "Placeholder — {score}/{total}. Flawless memory."
      }
    },

    // "spin the wheel": the PARTNER wins one reward, which the SENDER must deliver.
    // Only promise what you will actually do. 6-10 rewards. spinAgain: true = bonus spin.
    // One spin is saved in the browser; allowRetry gives one extra (confirmed) re-spin.
    wheel: {
      allowRetry: true,
      hint: "one spin. make it count.",
      rewards: [
        { emoji: "🎬", label: "Movie night", reward: "Placeholder — you pick the film and every snack." },
        { emoji: "🍝", label: "I cook", reward: "Placeholder — I cook whatever you want." },
        { emoji: "🌟", label: "Yes day", reward: "Placeholder — a day where my answer is yes." },
        { emoji: "✈️", label: "Next trip", reward: "Placeholder — you choose where we go next." },
        { emoji: "🔄", label: "Spin again", reward: "Lucky you — spin again!", spinAgain: true },
        { emoji: "💆", label: "Pamper you", reward: "Placeholder — a massage and no complaints." }
      ]
    },

    // "how well do you know me?" quiz.
    // answer = index (starting at 0) of the correct option.
    // reveal = optional short line shown after answering (the story behind it).
    quiz: {
      questions: [
        {
          q: "Placeholder — where did we have our first date?",
          options: ["Option A", "Option B", "Option C"],
          answer: 0,
          reveal: "Placeholder — a sweet or funny detail about the answer."
        },
        {
          q: "Placeholder — what is my go-to order?",
          options: ["Option A", "Option B", "Option C", "Option D"],
          answer: 1,
          reveal: "Placeholder."
        },
        {
          q: "Placeholder — what did I say the first time I saw you?",
          options: ["Option A", "Option B", "Option C"],
          answer: 2,
          reveal: "Placeholder."
        }
      ],
      // Shown at the end. {score} and {total} are filled in.
      results: {
        low: "Placeholder — {score}/{total}. A gentle roast. We have some catching up to do.",
        mid: "Placeholder — {score}/{total}. Not bad at all.",
        high: "Placeholder — {score}/{total}. You really do know me."
      }
    },

    // Pairs of cards. Each pair uses a photo (src) OR a short label/emoji (label).
    // 6 pairs is a good size on a phone. Photos should be small (under 300 KB).
    match: {
      pairs: [
        { label: "☕" }, { label: "🎬" }, { label: "✈️" },
        { label: "🌧️" }, { label: "🍜" }, { label: "🎶" }
      ],
      win: "Placeholder — all matched. Of course you did."
    }
  }
};