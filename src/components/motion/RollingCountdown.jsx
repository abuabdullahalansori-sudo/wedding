import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useWeddingConfig } from '../../lib/weddingSettings';

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

function getRemainingParts(targetIso) {
  const targetMs = new Date(targetIso).getTime();
  const diff = Math.max(0, targetMs - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

function RollingDigit({ digit }) {
  const numeric = Number.isFinite(digit) ? Math.min(9, Math.max(0, digit)) : 0;
  return (
    <span className="rolling-digit-mask" aria-hidden="true">
      <span
        className="rolling-digit-reel"
        style={{ transform: `translateY(-${numeric * 10}%)` }}
      >
        {DIGITS.map((d) => (
          <span key={d} className="rolling-digit-cell">
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

function CountdownTile({ value, label, minDigits = 2 }) {
  const padded = String(value).padStart(minDigits, '0');
  const chars = padded.split('').map((c) => Number(c));

  return (
    <div className="countdown-tile" aria-label={`${value} ${label}`}>
      <div className="countdown-digits" dir="ltr">
        {chars.map((d, idx) => (
          <RollingDigit key={`${idx}-${chars.length}`} digit={d} />
        ))}
      </div>
      <span className="countdown-label">{label}</span>
    </div>
  );
}

/**
 * Hitung mundur langsung dengan animasi rolling odometer yang halus
 * dan tombol "Simpan ke Kalender" (Google Calendar).
 */
export function RollingCountdown() {
  const WEDDING_CONFIG = useWeddingConfig();
  const [timeLeft, setTimeLeft] = useState(() =>
    getRemainingParts(WEDDING_CONFIG.eventIsoDate)
  );

  useEffect(() => {
    const tick = () => setTimeLeft(getRemainingParts(WEDDING_CONFIG.eventIsoDate));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [WEDDING_CONFIG.eventIsoDate]);

  const dayMinDigits = timeLeft.days >= 100 ? 3 : 2;

  return (
    <div className="countdown-block" dir="ltr" lang="id">
      <div
        className="countdown-grid"
        role="timer"
        aria-live="off"
        aria-label="Hitung mundur menuju hari pernikahan"
      >
        <CountdownTile value={timeLeft.days} label="Hari" minDigits={dayMinDigits} />
        <CountdownTile value={timeLeft.hours} label="Jam" />
        <CountdownTile value={timeLeft.minutes} label="Menit" />
        <CountdownTile value={timeLeft.seconds} label="Detik" />
      </div>

      <motion.a
        href={WEDDING_CONFIG.calendarUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="save-calendar-btn"
        whileHover={{
          y: -2,
          boxShadow: '0 10px 22px -6px rgba(158, 123, 79, 0.4)',
        }}
        whileTap={{ scale: 0.97 }}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="3"
            y="5"
            width="18"
            height="16"
            rx="3"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M8 3v4M16 3v4M3 10h18M12 13v5M9.5 15.5h5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
        <span>Simpan ke Kalender</span>
      </motion.a>
    </div>
  );
}
