import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useWeddingConfig } from '../lib/weddingSettings';
import { getMyLastRsvp, saveRsvpSubmission } from '../lib/storage';
import { AnimatedWords } from './motion/AnimatedWords';
import { RevealBlock } from './motion/RevealBlock';
import { WaxSealEnvelope } from './WaxSealEnvelope';

/**
 * Panel RSVP 01 -> 02 -> 03 -> 04 (tertanam di bagian bawah 02 / The big day).
 * Nama terisi otomatis dari ?to= atau riwayat RSVP tamu di localStorage.
 */
export function RsvpEnvelopeSection({ initialGuestName = '', onOpenLocation }) {
  const WEDDING_CONFIG = useWeddingConfig();
  const saved = getMyLastRsvp();
  const [stage, setStage] = useState('sealed');
  const [guestName, setGuestName] = useState(() => initialGuestName || saved?.name || '');
  const [selectedStatus, setSelectedStatus] = useState(() => saved?.status || 'hadir');
  const [errorMessage, setErrorMessage] = useState('');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const timersRef = useRef([]);
  const inputRef = useRef(null);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => clearTimers, []);

  const handleOpenEnvelope = () => {
    if (stage !== 'sealed') return;
    clearTimers();
    setErrorMessage('');
    setFeedbackMessage('');

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setStage('cardOut');
      return;
    }

    // Urutan sesuai prototipe Figcraft Flow 1:
    // RSVP 01 -> lifting (500ms) -> opened (800ms) -> cardOut (1200ms)
    setStage('lifting');
    timersRef.current.push(
      window.setTimeout(() => {
        setStage('opened');
      }, 500)
    );
    timersRef.current.push(
      window.setTimeout(() => {
        setStage('cardOut');
      }, 1300)
    );
  };

  const handleResetEnvelope = () => {
    clearTimers();
    setErrorMessage('');
    setFeedbackMessage('');
    setStage('sealed');
  };

  const handleSubmitStatus = (status) => {
    const cleanName = guestName.trim();
    if (!cleanName) {
      setFeedbackMessage('');
      setErrorMessage('Mohon isi nama lengkap Anda terlebih dahulu.');
      inputRef.current?.focus();
      return;
    }

    try {
      saveRsvpSubmission({ name: cleanName, status });
      setErrorMessage('');
      setSelectedStatus(status);

      if (status === 'hadir') {
        setFeedbackMessage(`Terima kasih, ${cleanName}. Kehadiran Anda telah tercatat.`);
        const reception = WEDDING_CONFIG.events.reception;
        onOpenLocation?.({
          eyebrow: 'LOKASI RESEPSI',
          heading: 'Terima kasih atas konfirmasi Anda',
          venue: reception.venue,
          address: reception.address,
          mapUrl: reception.mapUrl,
        });
      } else {
        setFeedbackMessage(
          `Terima kasih, ${cleanName}. Doa restu Anda telah tersimpan.`
        );
      }
    } catch (err) {
      setErrorMessage(err?.message || 'Gagal menyimpan konfirmasi kehadiran.');
    }
  };

  const isCardOut = stage === 'cardOut';

  return (
    <section
      className="rsvp-panel"
      id="rsvp"
      aria-label="Konfirmasi Kehadiran RSVP"
    >
      <div className="rsvp-frame-border" aria-hidden="true" />

      <header className="rsvp-header">
        <p className="rsvp-eyebrow">{WEDDING_CONFIG.coupleSpaced}</p>
        <p className="bilingual-ar-accent" lang="ar" dir="rtl">
          تأكيد الحضور
        </p>
        <AnimatedWords
          as="h2"
          className="rsvp-heading"
          text="Konfirmasi Kehadiran"
        />
        <p className="rsvp-date">{WEDDING_CONFIG.dateDots}</p>
      </header>

      <RevealBlock className="rsvp-envelope-slot" amount={0.15} hover="none">
        <div
          className={stage === 'sealed' ? 'rsvp-envelope-tap-area' : undefined}
          onClick={stage === 'sealed' ? handleOpenEnvelope : undefined}
        >
          <WaxSealEnvelope
            stage={stage}
            monogram={WEDDING_CONFIG.monogram}
            interactiveSeal={stage === 'sealed'}
            onSealClick={(e) => {
              e.stopPropagation();
              handleOpenEnvelope();
            }}
            sealAriaLabel="Ketuk segel untuk membuka kartu RSVP"
          >
            <form
              className="rsvp-card-form"
              onSubmit={(e) => e.preventDefault()}
              style={{
                opacity: isCardOut ? 1 : 0,
                pointerEvents: isCardOut ? 'auto' : 'none',
              }}
              aria-hidden={!isCardOut}
            >
              <p className="rsvp-card-title">RSVP</p>

              <label className="rsvp-label" htmlFor="rsvp-guest-name">
                Nama lengkap
              </label>
              <input
                ref={inputRef}
                id="rsvp-guest-name"
                type="text"
                className="rsvp-input"
                placeholder="Tulis nama Anda"
                maxLength={80}
                value={guestName}
                tabIndex={isCardOut ? 0 : -1}
                onChange={(e) => {
                  setGuestName(e.target.value);
                  if (errorMessage) setErrorMessage('');
                }}
              />

              <span className="rsvp-label rsvp-label--group">Kehadiran</span>
              <div className="rsvp-pill-row" role="group" aria-label="Pilihan kehadiran">
                <motion.button
                  type="button"
                  className={`rsvp-pill rsvp-pill--present${
                    selectedStatus === 'hadir' ? ' rsvp-pill--active' : ''
                  }`}
                  tabIndex={isCardOut ? 0 : -1}
                  onClick={() => handleSubmitStatus('hadir')}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.96 }}
                >
                  Hadir
                </motion.button>
                <motion.button
                  type="button"
                  className={`rsvp-pill rsvp-pill--absent${
                    selectedStatus === 'tidak_hadir' ? ' rsvp-pill--active' : ''
                  }`}
                  tabIndex={isCardOut ? 0 : -1}
                  onClick={() => handleSubmitStatus('tidak_hadir')}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.96 }}
                >
                  Tidak hadir
                </motion.button>
              </div>
            </form>
          </WaxSealEnvelope>
        </div>
      </RevealBlock>

      <div className="rsvp-footer">
        {errorMessage && (
          <p className="rsvp-message rsvp-message--error" role="alert">
            {errorMessage}
          </p>
        )}
        {!errorMessage && feedbackMessage && (
          <p className="rsvp-message rsvp-message--success" role="status">
            {feedbackMessage}
          </p>
        )}

        {stage === 'sealed' ? (
          <motion.button
            type="button"
            className="rsvp-hint-btn"
            onClick={handleOpenEnvelope}
            whileHover={{ y: -1, color: '#DFCD9D' }}
            whileTap={{ scale: 0.97 }}
          >
            Ketuk segel untuk membuka
          </motion.button>
        ) : isCardOut ? (
          <motion.button
            type="button"
            className="rsvp-hint-btn"
            onClick={handleResetEnvelope}
            whileHover={{ y: -1, color: '#DFCD9D' }}
            whileTap={{ scale: 0.97 }}
          >
            Ketuk untuk mengulang
          </motion.button>
        ) : (
          <p className="rsvp-hint-static">Membuka amplop…</p>
        )}
      </div>
    </section>
  );
}
