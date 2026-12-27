// Katalog 10 emot perayaan pernikahan & Islami (Noto Animated WebP + Custom SVG Stickers)
export const EMOTE_ITEMS = [
  {
    "id": "pesta",
    "label": "Pesta",
    "unicode": "🥳",
    "shortcode": ":pesta:",
    "webpPath": "/assets/emotes/pesta.webp"
  },
  {
    "id": "konfeti",
    "label": "Konfeti",
    "unicode": "🎉",
    "shortcode": ":konfeti:",
    "webpPath": "/assets/emotes/konfeti.webp"
  },
  {
    "id": "cincin",
    "label": "Cincin",
    "unicode": "💍",
    "shortcode": ":cincin:",
    "webpPath": "/assets/emotes/cincin.webp"
  },
  {
    "id": "hati",
    "label": "Hati",
    "unicode": "💖",
    "shortcode": ":hati:",
    "webpPath": "/assets/emotes/hati.webp"
  },
  {
    "id": "buket",
    "label": "Buket",
    "unicode": "💐",
    "shortcode": ":buket:",
    "webpPath": "/assets/emotes/buket.webp"
  },
  {
    "id": "kilau",
    "label": "Kilau",
    "unicode": "✨",
    "shortcode": ":kilau:",
    "webpPath": "/assets/emotes/kilau.webp"
  },
  {
    "id": "doa",
    "label": "Doa",
    "unicode": "🤲",
    "shortcode": ":doa:",
    "webpPath": "/assets/emotes/doa.webp"
  },
  {
    "id": "bahagia",
    "label": "Bahagia",
    "unicode": "🥰",
    "shortcode": ":bahagia:",
    "webpPath": "/assets/emotes/bahagia.webp"
  },
  {
    "id": "kue",
    "label": "Kue",
    "unicode": "🎂",
    "shortcode": ":kue:",
    "webpPath": "/assets/emotes/kue.webp"
  },
  {
    "id": "merpati",
    "label": "Merpati",
    "unicode": "🕊️",
    "shortcode": ":merpati:",
    "webpPath": "/assets/emotes/merpati.webp"
  }
];

export const EMOTE_BY_ID = Object.fromEntries(EMOTE_ITEMS.map((item) => [item.id, item]));
export const EMOTE_BY_SHORTCODE = Object.fromEntries(EMOTE_ITEMS.map((item) => [item.shortcode, item]));
export const EMOTE_BY_UNICODE = Object.fromEntries(
  EMOTE_ITEMS.flatMap((item) => [
    [item.unicode, item],
    [item.unicode.replace(/\uFE0F/g, ''), item],
  ])
);

export function parseReactionKey(key) {
  const [pack, id] = String(key || '').split(':');
  if ((pack === 'noto' || pack === 'svg') && EMOTE_BY_ID[id]) {
    return { pack, id, item: EMOTE_BY_ID[id] };
  }
  return null;
}

// Katalog Sticker Doa (ekstensibel — mudah menambah stiker doa kaligrafi lain di masa depan)
export const PRAYER_STICKERS = [
  {
    id: 'doa_barakallah',
    shortcode: ':doa-barakallah:',
    label: 'Doa Barakallahu Laka',
    arabicText: 'بَارَكَ اللّٰهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
    meaningText: 'Semoga Allah memberkahimu & menyatukan kalian dalam kebaikan',
    calligraphySrc: '/assets/emotes/doa-barakallah-calligraphy.png',
    coupleSrc: '/assets/emotes/doa-barakallah-couple.png?v=2',
  },
];

export const PRAYER_STICKER_BY_ID = Object.fromEntries(
  PRAYER_STICKERS.map((s) => [s.id, s])
);

export const PRAYER_STICKER_BY_SHORTCODE = Object.fromEntries(
  PRAYER_STICKERS.map((s) => [s.shortcode, s])
);
