import React, { useId } from 'react';
import { FIGCRAFT_VECTORS } from '../data/figcraftVectors';

/**
 * Komponen amplop emerald 8 lapis dengan segel lilin emas metalik "WS".
 * Mendukung 4 state sesuai alur Figcraft: 'sealed' | 'lifting' | 'opened' | 'cardOut'.
 */
export function WaxSealEnvelope({
  stage = 'sealed',
  monogram = 'SW',
  onSealClick,
  interactiveSeal = false,
  sealAriaLabel = 'Ketuk segel untuk membuka amplop',
  children,
}) {
  const uid = useId().replace(/:/g, '');
  const {
    envInnerFlapOpen,
    envLeftFold,
    envRightFold,
    envFront,
    envOuterFlapClosed,
  } = FIGCRAFT_VECTORS;

  const isShifted = stage === 'opened' || stage === 'cardOut';
  const isFlapOpen = stage === 'opened' || stage === 'cardOut';
  const isCardOut = stage === 'cardOut';
  const isSealLifting = stage === 'lifting';

  const idInnerFlap = `env-inner-${uid}`;
  const idLeftFold = `env-left-${uid}`;
  const idRightFold = `env-right-${uid}`;
  const idFront = `env-front-${uid}`;
  const idOuterFlap = `env-outer-${uid}`;

  return (
    <div className="envelope-scale-box">
      <div
        className={`envelope-wrapper${isShifted ? ' envelope-wrapper--shifted' : ''}${
          isCardOut ? ' envelope-wrapper--card-out' : ''
        }`}
      >
        {/* 1. Bayangan dasar */}
        <div className="envelope-shadow" aria-hidden="true" />

        {/* 2. Saku amplop */}
        <div className="envelope-pocket" aria-hidden="true" />

        {/* 3. Tutup dalam (terbuka ke atas) */}
        <svg
          className={`envelope-inner-flap${isFlapOpen ? ' envelope-inner-flap--open' : ''}`}
          viewBox="0 0 324 144"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={idInnerFlap} x1="0%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#A49384" />
              <stop offset="100%" stopColor="#6E5E51" />
            </linearGradient>
          </defs>
          <path
            d={envInnerFlapOpen.d}
            fill={`url(#${idInnerFlap})`}
            stroke="#D8BE94"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </svg>

        {/* 4. Kartu Surat (mengembang & meluncur naik saat cardOut) */}
        <div className={`envelope-letter${isCardOut ? ' envelope-letter--out' : ''}`}>
          <div className="envelope-letter-inner">{children}</div>
        </div>

        {/* 5a. Lipatan kiri */}
        <svg
          className="envelope-fold envelope-fold--left"
          viewBox="0 0 324 218"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={idLeftFold} x1="0%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#9C8B7C" />
              <stop offset="100%" stopColor="#6B5B4E" />
            </linearGradient>
          </defs>
          <path
            d={envLeftFold.d}
            fill={`url(#${idLeftFold})`}
            stroke="#D8BE94"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </svg>

        {/* 5b. Lipatan kanan */}
        <svg
          className="envelope-fold envelope-fold--right"
          viewBox="0 0 324 218"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={idRightFold} x1="0%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#6B5B4E" />
              <stop offset="100%" stopColor="#9C8B7C" />
            </linearGradient>
          </defs>
          <path
            d={envRightFold.d}
            fill={`url(#${idRightFold})`}
            stroke="#D8BE94"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </svg>

        {/* 6. Depan amplop */}
        <svg
          className="envelope-fold envelope-fold--front"
          viewBox="0 0 324 140"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={idFront} x1="0%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#948375" />
              <stop offset="100%" stopColor="#68584B" />
            </linearGradient>
          </defs>
          <path
            d={envFront.d}
            fill={`url(#${idFront})`}
            stroke="#D8BE94"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </svg>

        {/* 7. Tutup luar (hilang/menutup saat terbuka) */}
        <svg
          className={`envelope-outer-flap${isFlapOpen ? ' envelope-outer-flap--hidden' : ''}`}
          viewBox="0 0 324 144"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={idOuterFlap} x1="0%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#A69586" />
              <stop offset="100%" stopColor="#756457" />
            </linearGradient>
          </defs>
          <path
            d={envOuterFlapClosed.d}
            fill={`url(#${idOuterFlap})`}
            stroke="#D8BE94"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </svg>

        {/* 8. Segel lilin emas metalik "WS" */}
        <button
          type="button"
          className={`envelope-seal-btn${isSealLifting ? ' envelope-seal-btn--lifting' : ''}${
            !interactiveSeal ? ' envelope-seal-btn--static' : ''
          }`}
          onClick={interactiveSeal ? onSealClick : undefined}
          tabIndex={interactiveSeal ? 0 : -1}
          aria-label={interactiveSeal ? sealAriaLabel : undefined}
          aria-hidden={!interactiveSeal}
        >
          <span className="seal-layer-0" aria-hidden="true" />
          <span className="seal-layer-1" aria-hidden="true" />
          <span className="seal-layer-2" aria-hidden="true" />
          <span className="seal-monogram">{monogram}</span>
        </button>
      </div>
    </div>
  );
}
