import React from 'react';
import {
  EMOTE_BY_ID,
  EMOTE_BY_SHORTCODE,
  EMOTE_BY_UNICODE,
  EMOTE_ITEMS,
  PRAYER_STICKER_BY_SHORTCODE,
  PRAYER_STICKERS,
} from '../../data/emoteCatalog';
import { CustomSvgSticker } from './CustomSvgStickers';
import { PrayerSticker } from './PrayerSticker';

// Regex pencocokan shortcode Sticker Doa, shortcode stiker SVG, atau salah satu dari 10 emoji Unicode
const ESCAPED_TOKENS = [
  ...PRAYER_STICKERS.map((s) => s.shortcode),
  ...EMOTE_ITEMS.map((item) => item.shortcode),
  ...EMOTE_ITEMS.map((item) => item.unicode),
  ...EMOTE_ITEMS.map((item) => item.unicode.replace(/\uFE0F/g, '')),
]
  .filter(Boolean)
  .sort((a, b) => b.length - a.length)
  .map((token) => token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));

const EMOTE_TOKEN_REGEX = new RegExp(`(${ESCAPED_TOKENS.join('|')})`, 'g');

/**
 * Menampilkan 1 emot animasi:
 * - pack="noto": Google Noto 3D Animated WebP (lokal di /assets/emotes/*.webp)
 * - pack="svg": Stiker ilustrasi SVG kustom bergerak
 * - pack="doa": Sticker Doa berlapis transparan (~104px di komentar)
 */
export function AnimatedEmote({ id, pack = 'noto', size = 24, className = '' }) {
  if (pack === 'doa') {
    return <PrayerSticker id={id} width={size} className={className} />;
  }

  const item = EMOTE_BY_ID[id];
  if (!item) return null;

  if (pack === 'svg') {
    return <CustomSvgSticker id={id} size={size} className={className} />;
  }

  if (item.webpPath) {
    return (
      <img
        src={item.webpPath}
        width={size}
        height={size}
        alt={item.label}
        title={item.label}
        className={`noto-emote-img ${className}`.trim()}
        loading="lazy"
        draggable={false}
      />
    );
  }

  return (
    <span
      className={`noto-emote-fallback noto-emote-fallback--${id} ${className}`.trim()}
      style={{ fontSize: `${Math.round(size * 0.86)}px` }}
      role="img"
      aria-label={item.label}
    >
      {item.unicode}
    </span>
  );
}

export function hasAnyEmote(text) {
  if (!text) return false;
  EMOTE_TOKEN_REGEX.lastIndex = 0;
  return EMOTE_TOKEN_REGEX.test(String(text));
}

/**
 * Mengubah teks ucapan (campuran teks, emoji Unicode, :shortcode: SVG, dan :doa-...: Sticker Doa)
 * menjadi node React dengan animasi bergerak.
 * Sticker Doa tampil ukuran sedang (~104px) menyatu di sela teks komentar.
 */
export function renderRichWishMessage(text) {
  const source = String(text ?? '');
  if (!source) return null;

  const parts = source.split(EMOTE_TOKEN_REGEX).filter((part) => part !== '');
  let emoteCount = 0;
  let hasPrayerSticker = false;
  let hasText = false;

  const tokens = parts.map((part) => {
    const prayerItem = PRAYER_STICKER_BY_SHORTCODE[part];
    if (prayerItem) {
      hasPrayerSticker = true;
      return { type: 'prayer', item: prayerItem };
    }
    const svgItem = EMOTE_BY_SHORTCODE[part];
    if (svgItem) {
      emoteCount += 1;
      return { type: 'emote', pack: 'svg', item: svgItem };
    }
    const notoItem = EMOTE_BY_UNICODE[part];
    if (notoItem) {
      emoteCount += 1;
      return { type: 'emote', pack: 'noto', item: notoItem };
    }
    if (part.trim().length > 0) hasText = true;
    return { type: 'text', value: part };
  });

  const isJumbo = !hasText && !hasPrayerSticker && emoteCount > 0 && emoteCount <= 3;
  const emoteSize = isJumbo ? 38 : 22;

  return tokens.map((token, idx) => {
    if (token.type === 'text') {
      return <React.Fragment key={`t-${idx}`}>{token.value}</React.Fragment>;
    }
    if (token.type === 'prayer') {
      return (
        <span key={`p-${idx}`} className="inline-prayer-sticker-wrap">
          <PrayerSticker id={token.item.id} width={104} />
        </span>
      );
    }
    return (
      <span
        key={`e-${idx}`}
        className={`inline-emote-wrap${isJumbo ? ' inline-emote-wrap--jumbo' : ''}`}
      >
        <AnimatedEmote id={token.item.id} pack={token.pack} size={emoteSize} />
      </span>
    );
  });
}
