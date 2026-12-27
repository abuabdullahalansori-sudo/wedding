import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useWeddingConfig } from '../lib/weddingSettings';
import { WaxSealEnvelope } from './WaxSealEnvelope';

/**
 * Alur Pembuka 01 -> 02 -> 03 (Flow: 00 • Buka undangan)
 * Menampilkan amplop personal dengan nama tamu dari parameter URL ?to=
 */
export function OpeningModal({ guestName, isClosing, onOpenInvitation }) {
  const WEDDING_CONFIG = useWeddingConfig();
  const [stage, setStage] = useState('sealed');
  const isContentVisible = stage === 'cardOut';

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setStage('cardOut');
      return undefined;
    }

    // Sesuai prototipe Figcraft:
    // Pembuka 01 -> afterDelay 350ms -> Pembuka 02 (smartAnimate 900ms)
    // Pembuka 02 -> afterDelay 50ms -> Pembuka 03 (smartAnimate 1200ms)
    const t1 = window.setTimeout(() => {
      setStage('opened');
    }, 350);

    const t2 = window.setTimeout(() => {
      setStage('cardOut');
    }, 350 + 950);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  const handleSkipAnimation = () => {
    if (stage !== 'cardOut') {
      setStage('cardOut');
    }
  };

  return (
    <div
      className={`opening-overlay${isClosing ? ' opening-overlay--closing' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Pembuka Undangan Pernikahan Shofia dan Wildan"
      data-lenis-prevent
    >
      <div className="opening-card" onClick={handleSkipAnimation}>
        <div className="editorial-depth-layer" aria-hidden="true" />
        <div className="editorial-grain-layer" aria-hidden="true" />
        <div className="opening-frame-border" aria-hidden="true" />

        <header className="opening-header">
          <p className="opening-eyebrow">{WEDDING_CONFIG.coupleSpaced}</p>
          <p className="bilingual-ar-accent" lang="ar" dir="rtl">
            {WEDDING_CONFIG.opening.titleAr}
          </p>
          <h1 className="opening-title">{WEDDING_CONFIG.opening.title}</h1>
          <p className="opening-date">{WEDDING_CONFIG.dateDots}</p>
        </header>

        <div className="opening-envelope-slot">
          <WaxSealEnvelope
            stage={stage}
            monogram={WEDDING_CONFIG.monogram}
            interactiveSeal={stage !== 'cardOut'}
            onSealClick={handleSkipAnimation}
            sealAriaLabel="Buka amplop undangan"
          >
            <div
              className="opening-letter-content"
              style={{ opacity: isContentVisible ? 1 : 0 }}
            >
              <p className="opening-letter-salutation">
                {WEDDING_CONFIG.opening.salutation}
              </p>
              <p className="opening-letter-guest">{guestName}</p>
              <p className="opening-letter-body">
                {WEDDING_CONFIG.opening.lines.map((line) => (
                  <span key={line} style={{ display: 'block' }}>
                    {line}
                  </span>
                ))}
              </p>
            </div>
          </WaxSealEnvelope>
        </div>

        <footer className="opening-footer">
          <motion.button
            type="button"
            className={`opening-cta${
              isContentVisible ? ' opening-cta--visible' : ' opening-cta--hidden'
            }`}
            onClick={(e) => {
              e.stopPropagation();
              onOpenInvitation();
            }}
            whileHover={{
              y: -2,
              boxShadow: '0 14px 30px -8px rgba(223, 205, 157, 0.55)',
            }}
            whileTap={{ scale: 0.97 }}
          >
            {WEDDING_CONFIG.opening.ctaLabel}
          </motion.button>
        </footer>
      </div>
    </div>
  );
}
