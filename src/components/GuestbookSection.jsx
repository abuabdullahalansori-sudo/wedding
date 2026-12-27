import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useWeddingConfig } from '../lib/weddingSettings';
import { EMOTE_ITEMS, parseReactionKey, PRAYER_STICKERS } from '../data/emoteCatalog';
import { ScrollTrigger } from '../lib/smoothScroll';
import {
  deleteWishSubmission,
  getMyLastRsvp,
  getMyWishReactions,
  getWishes,
  isWishOwnedByCurrentSender,
  MY_REACTIONS_KEY,
  saveWishSubmission,
  toggleWishReaction,
  WISHES_STORAGE_KEY,
} from '../lib/storage';
import {
  AnimatedEmote,
  hasAnyEmote,
  renderRichWishMessage,
} from './emotes/AnimatedEmote';
import { PrayerSticker } from './emotes/PrayerSticker';
import { FloatingEmoteBurst, useEmoteBurst } from './emotes/FloatingEmoteBurst';
import { AnimatedWords } from './motion/AnimatedWords';
import { RevealBlock } from './motion/RevealBlock';
import { GoldSprig, IvoryCornerStar } from './Ornaments';

/**
 * Layar 03 / Komentar Tamu (Buku Tamu — Ucapan & Doa)
 * Dilengkapi:
 * - Barisan 10 emot perayaan pernikahan & Islami (2 tab: Emoji Animasi Noto & Stiker SVG Kustom)
 * - Live preview emot bergerak saat mengetik
 * - Reaksi emot (reaction counter) di setiap komentar
 * - Efek burst emot melayang naik saat diklik
 */
export function GuestbookSection({ initialGuestName = '' }) {
  const WEDDING_CONFIG = useWeddingConfig();
  const [name, setName] = useState(() => initialGuestName || getMyLastRsvp()?.name || '');
  const [message, setMessage] = useState('');
  const [activePack, setActivePack] = useState('noto'); // 'noto' | 'svg' | 'doa'
  const [wishes, setWishes] = useState(() => getWishes());
  const [myReactions, setMyReactions] = useState(() => getMyWishReactions());
  const [reactionPickerWishId, setReactionPickerWishId] = useState(null);
  const [reactionPickerPack, setReactionPickerPack] = useState('noto');
  const [confirmDeleteWishId, setConfirmDeleteWishId] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const textareaRef = useRef(null);
  const { bursts, triggerBurst } = useEmoteBurst();

  useEffect(() => {
    const sync = () => {
      setWishes(getWishes());
      setMyReactions(getMyWishReactions());
    };
    const handleStorage = (e) => {
      if (e.key === WISHES_STORAGE_KEY || e.key === MY_REACTIONS_KEY) sync();
    };
    window.addEventListener('undangan:wishes-updated', sync);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener('undangan:wishes-updated', sync);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const handleInsertEmote = (item, event) => {
    const textarea = textareaRef.current;
    const rawToken = activePack === 'svg' ? item.shortcode : item.unicode;

    const start = textarea ? textarea.selectionStart : message.length;
    const end = textarea ? textarea.selectionEnd : message.length;
    const before = message.slice(0, start);
    const after = message.slice(end);

    const needsLeadingSpace =
      activePack === 'svg' && before.length > 0 && !/\s$/.test(before);
    const needsTrailingSpace =
      activePack === 'svg' && after.length > 0 && !/^\s/.test(after);
    const insertion = `${needsLeadingSpace ? ' ' : ''}${rawToken}${
      needsTrailingSpace ? ' ' : ''
    }`;

    if (before.length + insertion.length + after.length > 300) {
      setErrorMessage('Ucapan sudah mendekati batas 300 karakter.');
      return;
    }

    const nextText = `${before}${insertion}${after}`;
    setMessage(nextText);
    if (errorMessage) setErrorMessage('');
    if (successMessage) setSuccessMessage('');

    triggerBurst({ id: item.id, pack: activePack }, event);

    window.requestAnimationFrame(() => {
      if (textarea) {
        const nextPos = start + insertion.length;
        textarea.focus();
        textarea.setSelectionRange(nextPos, nextPos);
      }
      ScrollTrigger.refresh();
    });
  };

  const handleInsertPrayerSticker = (sticker, event) => {
    const textarea = textareaRef.current;
    const rawToken = sticker.shortcode;

    const start = textarea ? textarea.selectionStart : message.length;
    const end = textarea ? textarea.selectionEnd : message.length;
    const before = message.slice(0, start);
    const after = message.slice(end);

    const needsLeadingSpace = before.length > 0 && !/\s$/.test(before);
    const needsTrailingSpace = after.length > 0 && !/^\s/.test(after);
    const insertion = `${needsLeadingSpace ? ' ' : ''}${rawToken}${
      needsTrailingSpace ? ' ' : ''
    }`;

    if (before.length + insertion.length + after.length > 300) {
      setErrorMessage('Ucapan sudah mendekati batas 300 karakter.');
      return;
    }

    setMessage(`${before}${insertion}${after}`);
    if (errorMessage) setErrorMessage('');
    if (successMessage) setSuccessMessage('');

    triggerBurst({ id: 'kilau', pack: 'noto' }, event);

    window.requestAnimationFrame(() => {
      if (textarea) {
        const nextPos = start + insertion.length;
        textarea.focus();
        textarea.setSelectionRange(nextPos, nextPos);
      }
      ScrollTrigger.refresh();
    });
  };

  const handleToggleReaction = (wishId, reactionKey, event) => {
    const parsed = parseReactionKey(reactionKey);
    const result = toggleWishReaction(wishId, reactionKey);
    setWishes(result.wishes);
    setMyReactions(result.myReactions);
    setReactionPickerWishId(null);

    if (result.added && parsed) {
      triggerBurst({ id: parsed.id, pack: parsed.pack }, event);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    try {
      saveWishSubmission({ name, message });
      setMessage('');
      setWishes(getWishes());
      setSuccessMessage('Terima kasih! Ucapan dan doa Anda sudah ditambahkan.');
      window.requestAnimationFrame(() => ScrollTrigger.refresh());
    } catch (err) {
      setErrorMessage(err?.message || 'Gagal mengirim ucapan.');
    }
  };

  const handleConfirmDelete = (wishId) => {
    setErrorMessage('');
    setSuccessMessage('');
    try {
      deleteWishSubmission(wishId);
      setConfirmDeleteWishId(null);
      if (reactionPickerWishId === wishId) setReactionPickerWishId(null);
      setWishes(getWishes());
      setMyReactions(getMyWishReactions());
      setSuccessMessage('Ucapan Anda telah dihapus.');
      window.requestAnimationFrame(() => ScrollTrigger.refresh());
    } catch (err) {
      setConfirmDeleteWishId(null);
      setErrorMessage(err?.message || 'Gagal menghapus ucapan.');
    }
  };

  const showLivePreview = hasAnyEmote(message);

  return (
    <>
      <FloatingEmoteBurst bursts={bursts} />

      <article
        className="guestbook-card"
        id="buku-tamu"
        aria-label="Buku Tamu Ucapan dan Doa"
      >
        <div className="guestbook-champagne-border" aria-hidden="true" />
        <IvoryCornerStar position="tl" />
        <IvoryCornerStar position="tr" />

        <header className="guestbook-header">
          <p className="bilingual-ar-accent" lang="ar" dir="rtl">
            سجل التهاني والدعوات
          </p>
          <p className="guestbook-eyebrow">BUKU TAMU</p>
          <AnimatedWords
            as="h2"
            className="guestbook-heading"
            text="Ucapan & Doa"
          />
          <RevealBlock className="guestbook-sprig" delay={0.1} hover="none">
            <GoldSprig />
          </RevealBlock>
          <p className="guestbook-subtitle">
            Nama dan ucapan bisa dibaca semua orang.
          </p>
        </header>

        <RevealBlock
          as="form"
          className="guestbook-form"
          hover="none"
          onSubmit={handleSubmit}
          noValidate
        >
          <input
            type="text"
            className="guestbook-input"
            placeholder="Nama Anda"
            aria-label="Nama Anda"
            maxLength={80}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errorMessage) setErrorMessage('');
              if (successMessage) setSuccessMessage('');
            }}
          />

          <div className="guestbook-textarea-wrap">
            <textarea
              ref={textareaRef}
              className="guestbook-textarea"
              placeholder={`Tulis ucapan untuk ${WEDDING_CONFIG.coupleShort}…`}
              aria-label={`Tulis ucapan untuk ${WEDDING_CONFIG.coupleShort}`}
              maxLength={300}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errorMessage) setErrorMessage('');
                if (successMessage) setSuccessMessage('');
              }}
            />
            <span className="guestbook-counter" aria-live="polite">
              {message.length} / 300
            </span>
          </div>

          {/* Pemilih Emot Animasi (selalu tampil di bawah kotak teks) */}
          <div className="emote-picker" aria-label="Pilih emot perayaan">
            <div className="emote-picker-head">
              <span className="emote-picker-label">Tambah emot &amp; sticker:</span>
              <div className="emote-pack-tabs" role="tablist" aria-label="Gaya emot">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activePack === 'noto'}
                  className={`emote-tab${activePack === 'noto' ? ' emote-tab--active' : ''}`}
                  onClick={() => setActivePack('noto')}
                >
                  ✨ Emoji
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activePack === 'svg'}
                  className={`emote-tab${activePack === 'svg' ? ' emote-tab--active' : ''}`}
                  onClick={() => setActivePack('svg')}
                >
                  💍 Stiker
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activePack === 'doa'}
                  className={`emote-tab${activePack === 'doa' ? ' emote-tab--active' : ''}`}
                  onClick={() => setActivePack('doa')}
                >
                  🤲 Sticker Doa
                </button>
              </div>
            </div>

            {activePack === 'doa' ? (
              <div className="prayer-sticker-grid" role="group" aria-label="Pilihan Sticker Doa">
                {PRAYER_STICKERS.map((sticker) => (
                  <motion.button
                    key={sticker.id}
                    type="button"
                    className="prayer-sticker-card-btn"
                    title={`Sisipkan ${sticker.label}`}
                    aria-label={`Sisipkan ${sticker.label}`}
                    onClick={(e) => handleInsertPrayerSticker(sticker, e)}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                  >
                    <PrayerSticker id={sticker.id} width={96} />
                    <span className="prayer-sticker-card-info">
                      <strong className="prayer-sticker-card-title">{sticker.label}</strong>
                      <span className="prayer-sticker-card-desc">
                        {sticker.meaningText}
                      </span>
                      <span className="prayer-sticker-card-cta">
                        Klik untuk sisipkan +
                      </span>
                    </span>
                  </motion.button>
                ))}
              </div>
            ) : (
              <div className="emote-grid" role="group" aria-label="Daftar emot perayaan">
                {EMOTE_ITEMS.map((item) => (
                  <motion.button
                    key={`${activePack}-${item.id}`}
                    type="button"
                    className="emote-tile"
                    title={`Tambah ${item.label}`}
                    aria-label={`Tambah emot ${item.label}`}
                    onClick={(e) => handleInsertEmote(item, e)}
                    whileHover={{ scale: 1.16, y: -2 }}
                    whileTap={{ scale: 0.86 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                  >
                    <AnimatedEmote id={item.id} pack={activePack} size={28} />
                  </motion.button>
                ))}
              </div>
            )}

            <AnimatePresence>
              {showLivePreview && (
                <motion.div
                  className="emote-live-preview"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <span className="emote-preview-tag">Pratinjau ucapan:</span>
                  <div className="emote-preview-body">
                    {renderRichWishMessage(message)}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <motion.button
            type="submit"
            className="guestbook-submit-btn"
            whileHover={{
              y: -2,
              boxShadow: '0 12px 26px -8px rgba(223, 205, 157, 0.5)',
            }}
            whileTap={{ scale: 0.98 }}
          >
            Kirim ucapan
          </motion.button>

          {errorMessage && (
            <p className="guestbook-feedback guestbook-feedback--error" role="alert">
              {errorMessage}
            </p>
          )}
          {!errorMessage && successMessage && (
            <p className="guestbook-feedback guestbook-feedback--success" role="status">
              {successMessage}
            </p>
          )}
        </RevealBlock>

        <section className="guestbook-list-section" aria-label="Daftar ucapan tamu">
          <div className="guestbook-list-header">
            <AnimatedWords
              as="h3"
              className="guestbook-list-heading"
              text="Ucapan tamu"
            />
            <span className="guestbook-count">{wishes.length} ucapan</span>
          </div>

          <div className="guestbook-divider" aria-hidden="true" />

          {wishes.length === 0 ? (
            <p className="guestbook-empty">Belum ada ucapan. Jadilah yang pertama!</p>
          ) : (
            <div className="guestbook-list">
              <AnimatePresence initial={false}>
                {wishes.map((wish) => {
                  const activeKeys = Array.isArray(myReactions[wish.id])
                    ? myReactions[wish.id]
                    : [];
                  const reactionEntries = Object.entries(wish.reactions || {})
                    .filter(([k, count]) => count > 0 && parseReactionKey(k))
                    .sort((a, b) => b[1] - a[1]);
                  const isPickerOpen = reactionPickerWishId === wish.id;
                  const isOwner = isWishOwnedByCurrentSender(wish);
                  const isConfirmingDelete = isOwner && confirmDeleteWishId === wish.id;

                  return (
                    <motion.article
                      key={wish.id}
                      className="guestbook-item"
                      layout
                      initial={{ opacity: 0, y: -12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div
                        className={`guestbook-avatar guestbook-avatar--${
                          wish.avatarTone === 'gold' ? 'gold' : 'emerald'
                        }`}
                        aria-hidden="true"
                      >
                        {wish.initial || wish.name?.[0]?.toUpperCase() || '?'}
                      </div>
                      <div className="guestbook-item-body">
                        <div className="guestbook-item-top">
                          <p className="guestbook-item-name">
                            {wish.name}
                            {isOwner && (
                              <span className="guestbook-owner-badge">Anda</span>
                            )}
                          </p>
                          {isOwner && (
                            <motion.button
                              type="button"
                              className={`guestbook-delete-trigger${
                                isConfirmingDelete ? ' guestbook-delete-trigger--active' : ''
                              }`}
                              onClick={() =>
                                setConfirmDeleteWishId(
                                  isConfirmingDelete ? null : wish.id
                                )
                              }
                              whileHover={{ scale: 1.04 }}
                              whileTap={{ scale: 0.94 }}
                              aria-label={`Hapus ucapan ${wish.name}`}
                              aria-expanded={isConfirmingDelete}
                            >
                              <svg
                                width="13"
                                height="13"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.9"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                              >
                                <path d="M3 6h18" />
                                <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
                                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                                <path d="M10 11v6M14 11v6" />
                              </svg>
                              <span>Hapus</span>
                            </motion.button>
                          )}
                        </div>
                        <p className="guestbook-item-message">
                          {renderRichWishMessage(wish.message)}
                        </p>

                        <AnimatePresence>
                          {isConfirmingDelete && (
                            <motion.div
                              className="guestbook-delete-confirm"
                              role="alertdialog"
                              aria-label="Konfirmasi hapus ucapan"
                              initial={{ opacity: 0, y: -4, height: 0 }}
                              animate={{ opacity: 1, y: 0, height: 'auto' }}
                              exit={{ opacity: 0, y: -4, height: 0 }}
                              transition={{ duration: 0.2 }}
                            >
                              <span className="guestbook-delete-prompt">
                                Hapus ucapan ini?
                              </span>
                              <div className="guestbook-delete-actions">
                                <button
                                  type="button"
                                  className="guestbook-confirm-cancel"
                                  onClick={() => setConfirmDeleteWishId(null)}
                                >
                                  Batal
                                </button>
                                <button
                                  type="button"
                                  className="guestbook-confirm-yes"
                                  onClick={() => handleConfirmDelete(wish.id)}
                                >
                                  Hapus
                                </button>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {/* Barisan Reaksi Emot per Komentar */}
                        <div className="guestbook-reactions-bar">
                          {reactionEntries.map(([rKey, count]) => {
                            const parsed = parseReactionKey(rKey);
                            const isMine = activeKeys.includes(rKey);
                            return (
                              <motion.button
                                key={rKey}
                                type="button"
                                className={`reaction-chip${
                                  isMine ? ' reaction-chip--mine' : ''
                                }`}
                                onClick={(e) => handleToggleReaction(wish.id, rKey, e)}
                                whileHover={{ scale: 1.08, y: -1 }}
                                whileTap={{ scale: 0.9 }}
                                aria-label={`Reaksi ${parsed.item.label}, jumlah ${count}`}
                                aria-pressed={isMine}
                              >
                                <AnimatedEmote
                                  id={parsed.id}
                                  pack={parsed.pack}
                                  size={18}
                                />
                                <span className="reaction-chip-count">{count}</span>
                              </motion.button>
                            );
                          })}

                          <motion.button
                            type="button"
                            className={`reaction-add-btn${
                              isPickerOpen ? ' reaction-add-btn--open' : ''
                            }`}
                            onClick={() =>
                              setReactionPickerWishId(isPickerOpen ? null : wish.id)
                            }
                            whileHover={{ scale: 1.06 }}
                            whileTap={{ scale: 0.92 }}
                            aria-label="Tambah reaksi emot"
                            aria-expanded={isPickerOpen}
                          >
                            + 😊
                          </motion.button>
                        </div>

                        <AnimatePresence>
                          {isPickerOpen && (
                            <motion.div
                              className="quick-reaction-popover"
                              initial={{ opacity: 0, y: -6, scale: 0.97 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: -4, scale: 0.97 }}
                              transition={{ duration: 0.2 }}
                            >
                              <div className="quick-reaction-tabs">
                                <button
                                  type="button"
                                  className={`emote-tab emote-tab--sm${
                                    reactionPickerPack === 'noto'
                                      ? ' emote-tab--active'
                                      : ''
                                  }`}
                                  onClick={() => setReactionPickerPack('noto')}
                                >
                                  ✨ Emoji
                                </button>
                                <button
                                  type="button"
                                  className={`emote-tab emote-tab--sm${
                                    reactionPickerPack === 'svg'
                                      ? ' emote-tab--active'
                                      : ''
                                  }`}
                                  onClick={() => setReactionPickerPack('svg')}
                                >
                                  💍 Stiker
                                </button>
                              </div>
                              <div className="quick-reaction-grid">
                                {EMOTE_ITEMS.map((item) => {
                                  const key = `${reactionPickerPack}:${item.id}`;
                                  return (
                                    <motion.button
                                      key={key}
                                      type="button"
                                      className="quick-reaction-tile"
                                      title={item.label}
                                      aria-label={`Beri reaksi ${item.label}`}
                                      onClick={(e) =>
                                        handleToggleReaction(wish.id, key, e)
                                      }
                                      whileHover={{ scale: 1.18 }}
                                      whileTap={{ scale: 0.85 }}
                                    >
                                      <AnimatedEmote
                                        id={item.id}
                                        pack={reactionPickerPack}
                                        size={22}
                                      />
                                    </motion.button>
                                  );
                                })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </section>
      </article>
    </>
  );
}
