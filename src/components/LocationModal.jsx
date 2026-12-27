import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useWeddingConfig } from '../lib/weddingSettings';
import { FIGCRAFT_VECTORS } from '../data/figcraftVectors';

/**
 * Layar Lokasi 01 -> Lokasi 02 -> Google Maps (modal animasi peta ilustratif).
 * Pin jatuh dari y=12 ke y=39 dan bayangan melebar (rx 10->37, ry 4->11),
 * lalu otomatis membuka Google Maps di tab baru dengan fallback tombol manual.
 */
export function LocationModal({ locationTarget, onClose }) {
  const WEDDING_CONFIG = useWeddingConfig();
  const [pinLanded, setPinLanded] = useState(false);
  const [mapsTriggered, setMapsTriggered] = useState(false);

  useEffect(() => {
    if (!locationTarget) return undefined;

    setPinLanded(false);
    setMapsTriggered(false);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const pinTimer = window.setTimeout(
      () => setPinLanded(true),
      prefersReducedMotion ? 0 : 100
    );

    const openTimer = window.setTimeout(() => {
      setMapsTriggered(true);
      try {
        window.open(locationTarget.mapUrl, '_blank', 'noopener,noreferrer');
      } catch {
        // Fallback tombol manual selalu tersedia
      }
    }, prefersReducedMotion ? 300 : 1050);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(pinTimer);
      window.clearTimeout(openTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [locationTarget, onClose]);

  if (!locationTarget) return null;

  const { mapPark, mapGarden, mapRiver, mapRoad, mapRoute, mapPin } = FIGCRAFT_VECTORS;

  return (
    <div
      className="location-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`Peta ${locationTarget.venue}`}
      data-lenis-prevent
      onClick={onClose}
    >
      <motion.div
        className="location-card"
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="location-frame-border" aria-hidden="true" />

        <button
          type="button"
          className="location-close-btn"
          onClick={onClose}
          aria-label="Tutup peta lokasi"
        >
          ×
        </button>

        <header className="location-header">
          <p className="location-eyebrow">{WEDDING_CONFIG.coupleSpaced}</p>
          <h2 className="location-heading">{locationTarget.heading}</h2>
        </header>

        {/* Peta ilustratif vektor asli dari Web Undangan.figcraft */}
        <div className="location-map-wrap">
          <svg
            className="location-map-svg"
            viewBox="0 0 340 288"
            width="340"
            height="288"
            role="img"
            aria-label={`Ilustrasi rute menuju ${locationTarget.venue}`}
          >
            <rect width="340" height="288" rx="24" fill="#F0E6D8" />
            <path transform="translate(19, 20)" d={mapPark.d} fill="#D1D5B8" />
            <path transform="translate(203, 163)" d={mapGarden.d} fill="#D1D5B8" />
            <path
              transform="translate(6, 15)"
              d={mapRiver.d}
              stroke="#C2D0CC"
              strokeWidth="15"
              strokeLinecap="round"
              fill="none"
            />
            <path
              transform="translate(4, 4)"
              d={mapRoad.d}
              stroke="#FFFFFF"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
            />
            <path
              transform="translate(69, 99)"
              d={mapRoute.d}
              stroke="#726154"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <circle
              cx="69"
              cy="218"
              r="6.5"
              fill="#726154"
              stroke="#FAF4EC"
              strokeWidth="3"
            />
            {/* Bayangan pin (Lokasi 01: rx=10, ry=4 -> Lokasi 02: rx=37, ry=11) */}
            <ellipse
              className={`location-pin-shadow${
                pinLanded ? ' location-pin-shadow--landed' : ''
              }`}
              cx="227"
              cy="99"
              rx={pinLanded ? 37 : 10}
              ry={pinLanded ? 11 : 4}
              fill="#726154"
              fillOpacity="0.2"
            />
            {/* Pin lokasi (Lokasi 01: y=12 -> Lokasi 02: y=39) */}
            <g
              className={`location-pin-group${
                pinLanded ? ' location-pin-group--landed' : ''
              }`}
            >
              <path d={mapPin.d} fill="#726154" />
              <circle cx="24" cy="24" r="10" fill="#E4CCA0" />
            </g>
          </svg>
        </div>

        <div className="location-info">
          <p className="location-label">{locationTarget.eyebrow}</p>
          <p className="location-venue">{locationTarget.venue}</p>
          <p className="location-address">{locationTarget.address}</p>
        </div>

        <footer className="location-footer">
          <p className="location-status" role="status">
            {mapsTriggered ? 'Peta siap dibuka di Google Maps' : 'Membuka Google Maps…'}
          </p>
          <div className="location-actions">
            <motion.a
              href={locationTarget.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="location-maps-cta"
              whileHover={{
                y: -2,
                boxShadow: '0 12px 26px -8px rgba(223, 205, 157, 0.5)',
              }}
              whileTap={{ scale: 0.97 }}
            >
              Buka di Google Maps ↗
            </motion.a>
            <button
              type="button"
              className="location-back-btn"
              onClick={onClose}
            >
              Kembali ke Undangan
            </button>
          </div>
        </footer>
      </motion.div>
    </div>
  );
}
