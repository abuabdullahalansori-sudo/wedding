import React from 'react';

/**
 * 10 Stiker Ilustrasi SVG Kustom Bergerak — palet coklat espresso, emas champagne, krem & blush
 * selaras dengan tema undangan pernikahan Wildan & Shofia.
 */
export function CustomSvgSticker({ id, size = 28, className = '' }) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    fill: 'none',
    className: `svg-sticker svg-sticker--${id} ${className}`.trim(),
    'aria-hidden': 'true',
  };

  switch (id) {
    case 'pesta':
      return (
        <svg {...props}>
          {/* Party hat & joyful blushing face */}
          <g className="stk-bob">
            <circle cx="24" cy="27" r="15" fill="#F5D9A2" stroke="#A88A57" strokeWidth="1.4" />
            <circle cx="17" cy="29" r="3" fill="#EBA6A9" opacity="0.7" />
            <circle cx="31" cy="29" r="3" fill="#EBA6A9" opacity="0.7" />
            <path d="M16 25c1.5-2 3.5-2 5 0" stroke="#594A40" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M27 25c1.5-2 3.5-2 5 0" stroke="#594A40" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M20 31c2 2.5 6 2.5 8 0" stroke="#594A40" strokeWidth="1.8" strokeLinecap="round" />
            {/* Party hat */}
            <path d="M17 15L24 3l7 12z" fill="#8C7A6B" stroke="#E4CCA0" strokeWidth="1.3" strokeLinejoin="round" />
            <circle cx="24" cy="3" r="2.2" fill="#D7B574" />
          </g>
          <path className="stk-sparkle" d="M8 14l1.2-3 1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2z" fill="#DFCD9D" />
          <circle className="stk-confetti-a" cx="39" cy="12" r="2" fill="#EBA6A9" />
          <circle className="stk-confetti-b" cx="41" cy="20" r="1.6" fill="#D7B574" />
        </svg>
      );

    case 'konfeti':
      return (
        <svg {...props}>
          <g className="stk-pop">
            <path d="M7 39l10-20 12 12z" fill="#D7B574" stroke="#805321" strokeWidth="1.3" strokeLinejoin="round" />
            <path d="M13 27l7 7M10 33l4 4" stroke="#FAF6ED" strokeWidth="1.4" strokeLinecap="round" />
          </g>
          <g className="stk-burst">
            <path d="M24 18c2-5 6-8 10-8" stroke="#EBA6A9" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M29 24c5-2 9-2 13 1" stroke="#DFCD9D" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M22 14l1-4M38 14l3-3M35 30l3 2" stroke="#D7B574" strokeWidth="2" strokeLinecap="round" />
            <circle cx="28" cy="9" r="2.2" fill="#A5C9C8" />
            <circle cx="40" cy="19" r="2" fill="#EBA6A9" />
            <rect x="31" y="16" width="3.5" height="3.5" rx="0.8" transform="rotate(28 31 16)" fill="#FAF6ED" />
          </g>
        </svg>
      );

    case 'cincin':
      return (
        <svg {...props}>
          <g className="stk-sway-gentle">
            <circle cx="24" cy="29" r="12" stroke="#D7B574" strokeWidth="3.8" fill="none" />
            <circle cx="24" cy="29" r="12" stroke="#FFE3A3" strokeWidth="1" fill="none" opacity="0.85" />
            {/* Diamond */}
            <path d="M18 14l6-6 6 6-6 6z" fill="#E8F4F3" stroke="#A5C9C8" strokeWidth="1.2" strokeLinejoin="round" />
            <path d="M18 14h12M24 8l-3 6 3 6 3-6z" stroke="#FFFFFF" strokeWidth="0.9" opacity="0.9" />
          </g>
          <path className="stk-twinkle-a" d="M9 14l1.1-2.8L11.2 14l2.8 1.1-2.8 1.1-1.1 2.8-1.1-2.8L6.2 15.1z" fill="#FFE3A3" />
          <path className="stk-twinkle-b" d="M37 11l0.9-2.4L38.8 11l2.4 0.9-2.4 0.9-0.9 2.4-0.9-2.4-2.4-0.9z" fill="#DFCD9D" />
        </svg>
      );

    case 'hati':
      return (
        <svg {...props}>
          <g className="stk-heartbeat">
            <path
              d="M24 41C24 41 7 30 7 18.5 7 12.5 11.7 8 17.2 8c3.2 0 5.6 1.6 6.8 3.8C25.2 9.6 27.6 8 30.8 8 36.3 8 41 12.5 41 18.5 41 30 24 41 24 41z"
              fill="#DF8E96"
              stroke="#FAF6ED"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path d="M14 15c1-2.2 3-3.2 5-3" stroke="#FAF6ED" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
          </g>
          <path className="stk-twinkle-a" d="M39 10l1-2.5 1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1z" fill="#FFE3A3" />
        </svg>
      );

    case 'buket':
      return (
        <svg {...props}>
          <g className="stk-sway">
            {/* Leaves */}
            <path d="M24 27C16 25 11 19 10 12c6 1 11 6 14 15z" fill="#8C916E" stroke="#5E6B4B" strokeWidth="1" />
            <path d="M24 27c8-2 13-8 14-15-6 1-11 6-14 15z" fill="#8C916E" stroke="#5E6B4B" strokeWidth="1" />
            {/* Paper wrap */}
            <path d="M16 26l8 16 8-16-8 2z" fill="#EFE2C9" stroke="#D7B574" strokeWidth="1.3" strokeLinejoin="round" />
            <path d="M21 31h6" stroke="#DF8E96" strokeWidth="2.2" strokeLinecap="round" />
            {/* Roses */}
            <circle cx="17" cy="18" r="5.5" fill="#FAF6ED" stroke="#DFCD9D" strokeWidth="1.2" />
            <circle cx="31" cy="18" r="5.5" fill="#FAF6ED" stroke="#DFCD9D" strokeWidth="1.2" />
            <circle cx="24" cy="13" r="6" fill="#EBA6A9" stroke="#FAF6ED" strokeWidth="1.2" />
            <circle cx="24" cy="21" r="5.2" fill="#F2DFD5" stroke="#DFCD9D" strokeWidth="1.1" />
            <circle cx="24" cy="13" r="2" fill="#C9737D" />
          </g>
        </svg>
      );

    case 'kilau':
      return (
        <svg {...props}>
          {/* 8-point Islamic star + gold sparkles */}
          <g className="stk-spin-glow">
            <path
              d="M24 6l3.8 11.2L39 14l-3.2 11.2L44 29l-11.2 3.8L36 44l-11.2-3.2L21 44l-3.8-11.2L6 36l3.2-11.2L4 21l11.2-3.8L12 6l11.2 3.2z"
              fill="#DFCD9D"
              stroke="#FFE3A3"
              strokeWidth="1.2"
              strokeLinejoin="round"
              transform="scale(0.68) translate(11, 11)"
            />
          </g>
          <path className="stk-twinkle-a" d="M10 12l1.2-3.2L12.4 12l3.2 1.2-3.2 1.2-1.2 3.2-1.2-3.2L6.8 13.2z" fill="#FFE3A3" />
          <path className="stk-twinkle-b" d="M37 33l1.1-2.8L39.2 33l2.8 1.1-2.8 1.1-1.1 2.8-1.1-2.8-2.8-1.1z" fill="#FAF6ED" />
          <circle className="stk-confetti-a" cx="37" cy="13" r="2" fill="#D7B574" />
        </svg>
      );

    case 'doa':
      return (
        <svg {...props}>
          <circle className="stk-glow-ring" cx="24" cy="16" r="10" fill="#FFE3A3" opacity="0.22" />
          <g className="stk-float">
            <path
              d="M24 39c-7 0-12-4-13-11l-1-9c0-2 2.5-2.5 3.5-0.5L17 25V13c0-2 3-2 3 0v10M24 39c7 0 12-4 13-11l1-9c0-2-2.5-2.5-3.5-0.5L31 25V13c0-2-3-2-3 0v10"
              fill="#F5D9A2"
              stroke="#A88A57"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M20 26c0-4 2-6 4-6s4 2 4 6v12h-8z" fill="#EAD5AA" stroke="#A88A57" strokeWidth="1.1" />
          </g>
          <path className="stk-twinkle-a" d="M24 5l1.2-2.8L26.4 5l2.8 1.2-2.8 1.2-1.2 2.8-1.2-2.8L21.2 6.2z" fill="#FFE3A3" />
        </svg>
      );

    case 'bahagia':
      return (
        <svg {...props}>
          <g className="stk-bob">
            <circle cx="24" cy="25" r="15" fill="#F5D9A2" stroke="#A88A57" strokeWidth="1.4" />
            <circle cx="16.5" cy="27.5" r="3.2" fill="#EBA6A9" opacity="0.78" />
            <circle cx="31.5" cy="27.5" r="3.2" fill="#EBA6A9" opacity="0.78" />
            <path d="M16 23c1.5-2 3.5-2 5 0M27 23c1.5-2 3.5-2 5 0" stroke="#594A40" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M20 29c2 2.8 6 2.8 8 0" stroke="#594A40" strokeWidth="1.8" strokeLinecap="round" />
          </g>
          <path className="stk-orbit-a" d="M10 14c0-2 2.5-3 3.8-1.2C15 11 17.5 12 17.5 14c0 2.5-3.7 4.8-3.7 4.8S10 16.5 10 14z" fill="#DF8E96" />
          <path className="stk-orbit-b" d="M33 11c0-1.6 2-2.4 3-1 1-1.4 3-0.6 3 1 0 2-3 3.8-3 3.8s-3-1.8-3-3.8z" fill="#DF8E96" />
        </svg>
      );

    case 'kue':
      return (
        <svg {...props}>
          {/* Tiered wedding cake */}
          <rect x="10" y="39" width="28" height="3" rx="1.5" fill="#D7B574" />
          <rect x="12" y="29" width="24" height="10" rx="2.5" fill="#FAF6ED" stroke="#DFCD9D" strokeWidth="1.2" />
          <path d="M12 32c2.5 2 5 2 7 0s4.5-2 5 0 3 2 5 0 4.5-2 7 0" stroke="#EBA6A9" strokeWidth="2" strokeLinecap="round" />
          <rect x="16" y="19" width="16" height="10" rx="2.5" fill="#F2DFD5" stroke="#DFCD9D" strokeWidth="1.2" />
          <rect x="22.5" y="11" width="3" height="8" rx="1" fill="#DFCD9D" />
          {/* Flickering flame */}
          <path className="stk-flame" d="M24 4c2.4 3 2.8 5.2 0 7-2.8-1.8-2.4-4 0-7z" fill="#FFE3A3" stroke="#D7B574" strokeWidth="0.8" />
        </svg>
      );

    case 'merpati':
    default:
      return (
        <svg {...props}>
          <g className="stk-dove-glide">
            {/* Back wing */}
            <path className="stk-wing" d="M20 22c-3-8-10-12-13-11 2 6 5 11 10 13z" fill="#E8E4D8" stroke="#D7B574" strokeWidth="1" />
            {/* Dove body */}
            <path
              d="M9 32c5-1 8-5 11-9 3-4 7-7 13-7 3 0 5 1.5 6 4-3 1-5 3-7 6-3 5-8 8-15 8-3 0-6-0.7-8-2z"
              fill="#FAF6ED"
              stroke="#DFCD9D"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            {/* Front wing */}
            <path className="stk-wing" d="M22 23c1-8 7-13 12-14-1 7-4 13-9 16z" fill="#FAF6ED" stroke="#DFCD9D" strokeWidth="1.1" />
            <circle cx="33.5" cy="19.5" r="1.2" fill="#594A40" />
            <path d="M39 20l4 1-4 1.5z" fill="#D7B574" />
            {/* Olive sprig in beak */}
            <path d="M40 22c2 3 3 5 3 7" stroke="#7D9B84" strokeWidth="1.2" strokeLinecap="round" />
            <circle cx="43.5" cy="25.5" r="1.6" fill="#7D9B84" />
          </g>
        </svg>
      );
  }
}
