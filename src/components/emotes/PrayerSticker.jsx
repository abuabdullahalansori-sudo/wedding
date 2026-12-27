import React from 'react';
import { PRAYER_STICKER_BY_ID } from '../../data/emoteCatalog';

/**
 * Komponen Sticker Doa berlapis (latar hitam sudah dihapus transparan):
 * - Sapuan kilau emas (gold shimmer mask) pada kaligrafi Arab 3D
 * - Animasi melayang lembut (float & sway) pada pasangan chibi
 * - Bintang emas berkelip & hati kecil melayang
 */
export function PrayerSticker({ id = 'doa_barakallah', width = 104, className = '' }) {
  const sticker = PRAYER_STICKER_BY_ID[id];
  if (!sticker) return null;

  return (
    <span
      className={`prayer-sticker ${className}`.trim()}
      style={{ width: `${width}px` }}
      role="img"
      aria-label={sticker.label}
      title={sticker.meaningText}
    >
      <span className="prayer-sticker-aura" aria-hidden="true" />

      {/* Layer atas: Kaligrafi emas 3D + gold shimmer sweep */}
      <span className="prayer-sticker-calligraphy-wrap" aria-hidden="true">
        <img
          src={sticker.calligraphySrc}
          alt=""
          className="prayer-sticker-calligraphy"
          draggable={false}
        />
        <span
          className="prayer-sticker-shimmer"
          style={{
            WebkitMaskImage: `url(${sticker.calligraphySrc})`,
            maskImage: `url(${sticker.calligraphySrc})`,
          }}
        />
      </span>

      {/* Layer bawah: Ilustrasi pasangan chibi islami */}
      <span className="prayer-sticker-couple-wrap" aria-hidden="true">
        <img
          src={sticker.coupleSrc}
          alt=""
          className="prayer-sticker-couple"
          draggable={false}
        />
      </span>

      {/* Overlay kilau bintang & hati kecil */}
      <svg
        className="prayer-sticker-sparkles"
        viewBox="0 0 100 160"
        fill="none"
        aria-hidden="true"
      >
        <path
          className="prayer-twinkle prayer-twinkle--1"
          d="M14 22l1.6-4.2L17.2 22l4.2 1.6-4.2 1.6-1.6 4.2-1.6-4.2L9.8 23.6z"
          fill="#C9A45A"
        />
        <path
          className="prayer-twinkle prayer-twinkle--2"
          d="M88 16l1.3-3.4L90.6 16l3.4 1.3-3.4 1.3-1.3 3.4-1.3-3.4L84.6 17.3z"
          fill="#B58B50"
        />
        <path
          className="prayer-twinkle prayer-twinkle--3"
          d="M84 92l1.4-3.6L86.8 92l3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6L80.4 93.4z"
          fill="#C9A45A"
        />
        <path
          className="prayer-heart-float"
          d="M10 86c0-2.2 2.6-3.2 4-1.3 1.4-1.9 4-0.9 4 1.3 0 2.8-4 5.2-4 5.2s-4-2.4-4-5.2z"
          fill="#EBA6A9"
        />
      </svg>
    </span>
  );
}
