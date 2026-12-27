import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  clearLocalFirebaseConfig,
  formatFirebaseEnvSnippet,
  getActiveFirebaseConfig,
  saveLocalFirebaseConfig,
} from '../config/firebaseConfig';
import { testAndPushInitialCloudSync } from '../lib/firebaseCloud';
import { deriveWeddingConfig, useWeddingConfig } from '../lib/weddingSettings';
import {
  clearAllWishes,
  clearSampleRsvpEntries,
  computeAdminPinHash,
  getEventSettings,
  getRsvpEntries,
  getWishes,
  isAdminSessionUnlocked,
  resetEventSettings,
  resetRsvpToSample,
  resetWishesToSample,
  RSVP_STORAGE_KEY,
  saveEventSettings,
  setAdminSessionUnlocked,
  syncAllFromCloud,
  WISHES_STORAGE_KEY,
} from '../lib/storage';
import { renderRichWishMessage } from './emotes/AnimatedEmote';
import { AnimatedWords } from './motion/AnimatedWords';
import { LockIcon } from './Ornaments';

const VENUE_AR_PRESETS = [
  { label: 'Rumah Wanita', ar: 'منزل العروس' },
  { label: 'Rumah Pria', ar: 'منزل العريس' },
  { label: 'Masjid', ar: 'المسجد' },
  { label: 'Gedung/Aula', ar: 'قاعة الاحتفالات' },
  { label: 'Hotel', ar: 'الفندق' },
];

function getMenuFromUrl(fallback = 'rsvp') {
  if (typeof window === 'undefined') return fallback;
  const params = new URLSearchParams(window.location.search);
  const menu = params.get('menu');
  return menu === 'komentar' || menu === 'rsvp' || menu === 'link' || menu === 'acara'
    ? menu
    : fallback;
}

async function copyTextSafe(text) {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // fallback di bawah (HTTP LAN)
    }
  }
  if (typeof document !== 'undefined') {
    const el = document.createElement('textarea');
    el.value = text;
    el.setAttribute('readonly', '');
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.select();
    try {
      const ok = document.execCommand('copy');
      document.body.removeChild(el);
      return ok;
    } catch {
      document.body.removeChild(el);
    }
  }
  return false;
}

function buildGuestInviteUrl(baseUrl, guestName) {
  const cleanBase = String(baseUrl || '').trim().replace(/\/+$/, '');
  const encoded = encodeURIComponent(guestName.trim()).replace(/%20/g, '+');
  const isPublicHttps = /^https:\/\//i.test(cleanBase);
  return isPublicHttps
    ? `${cleanBase}/api/share?to=${encoded}`
    : `${cleanBase}/?to=${encoded}`;
}

function buildWhatsAppMessage(guestName, inviteUrl, config) {
  return [
    `Assalamu'alaikum Warahmatullahi Wabarakatuh`,
    ``,
    `Kepada Yth. *${guestName}*,`,
    `Dengan memohon rahmat dan ridho Allah Ta'ala, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri pernikahan kami:`,
    ``,
    `*${config.coupleShort}*`,
    `${config.dayName}, ${config.dateLong}`,
    ``,
    `Buka undangan khusus Anda di sini:`,
    inviteUrl,
    ``,
    `Merupakan suatu kebahagiaan dan kehormatan bagi kami apabila berkenan hadir dan memberikan doa restu.`,
  ].join('\n');
}

/**
 * Dashboard Admin terproteksi PIN dengan 4 menu terpisah:
 * 1. Kehadiran RSVP (ADMIN / RSVP)
 * 2. Komentar Tamu (ADMIN / KOMENTAR)
 * 3. Buat Link Tamu (ADMIN / LINK TAMU)
 * 4. Pengaturan Acara & Cloud Firebase (ADMIN / ACARA)
 */
export function AdminDashboard({ initialMenu = 'rsvp' }) {
  const WEDDING_CONFIG = useWeddingConfig();
  const [unlocked, setUnlocked] = useState(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const expectedPin = String(WEDDING_CONFIG.admin.pin || '').trim();
      if (expectedPin && params.get('pin') === expectedPin) {
        setAdminSessionUnlocked(true);
        return true;
      }
    }
    return isAdminSessionUnlocked();
  });

  const [activeMenu, setActiveMenu] = useState(() => getMenuFromUrl(initialMenu));
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [entries, setEntries] = useState(() => getRsvpEntries());
  const [wishes, setWishes] = useState(() => getWishes());
  const [filter, setFilter] = useState('all'); // 'all' | 'hadir' | 'tidak_hadir'
  const [confirmClearAll, setConfirmClearAll] = useState(false);
  const [adminNotice, setAdminNotice] = useState('');
  const [adminError, setAdminError] = useState('');
  const [baseUrlInput, setBaseUrlInput] = useState(() =>
    typeof window !== 'undefined' ? window.location.origin : 'https://undangan.example.com'
  );
  const [guestNamesInput, setGuestNamesInput] = useState(
    'Aisyah Putri\nBudi Santoso & Pasangan\nKeluarga Bapak Hendra'
  );
  const [copiedId, setCopiedId] = useState('');
  const [eventForm, setEventForm] = useState(() => getEventSettings());
  const [eventNotice, setEventNotice] = useState('');
  const [eventError, setEventError] = useState('');
  const [savingEvent, setSavingEvent] = useState(false);
  const [cloudConfig, setCloudConfig] = useState(() => getActiveFirebaseConfig());
  const [showCloudSetup, setShowCloudSetup] = useState(false);
  const [cloudInput, setCloudInput] = useState('');
  const [cloudBusy, setCloudBusy] = useState(false);
  const [cloudNotice, setCloudNotice] = useState('');
  const [cloudError, setCloudError] = useState('');

  useEffect(() => {
    setActiveMenu(getMenuFromUrl(initialMenu));
  }, [initialMenu]);

  useEffect(() => {
    const syncRsvp = () => setEntries(getRsvpEntries());
    const syncWishes = () => setWishes(getWishes());
    const syncSettings = () => setEventForm(getEventSettings());
    const syncCloud = () => setCloudConfig(getActiveFirebaseConfig());
    const handleStorage = (e) => {
      if (e.key === RSVP_STORAGE_KEY) syncRsvp();
      if (e.key === WISHES_STORAGE_KEY) syncWishes();
    };
    const handlePop = () => setActiveMenu(getMenuFromUrl(initialMenu));

    window.addEventListener('undangan:rsvp-updated', syncRsvp);
    window.addEventListener('undangan:wishes-updated', syncWishes);
    window.addEventListener('undangan:settings-updated', syncSettings);
    window.addEventListener('undangan:cloud-updated', syncCloud);
    window.addEventListener('storage', handleStorage);
    window.addEventListener('popstate', handlePop);
    return () => {
      window.removeEventListener('undangan:rsvp-updated', syncRsvp);
      window.removeEventListener('undangan:wishes-updated', syncWishes);
      window.removeEventListener('undangan:settings-updated', syncSettings);
      window.removeEventListener('undangan:cloud-updated', syncCloud);
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('popstate', handlePop);
    };
  }, [initialMenu]);

  const switchMenu = (nextMenu) => {
    setActiveMenu(nextMenu);
    setConfirmClearAll(false);
    setAdminNotice('');
    setAdminError('');
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('menu', nextMenu);
      window.history.replaceState({}, '', url.toString());
    }
  };

  const handleUnlock = (e) => {
    e.preventDefault();
    const expectedPin = String(WEDDING_CONFIG.admin.pin || '').trim();
    if (!expectedPin) {
      setPinError('PIN Admin belum dikonfigurasi pada Environment Variables (VITE_ADMIN_PIN).');
      return;
    }
    if (pinInput.trim() === expectedPin) {
      setAdminSessionUnlocked(true);
      setUnlocked(true);
      setPinError('');
      setPinInput('');
    } else {
      setPinError('PIN salah. Silakan coba lagi.');
    }
  };

  const handleLock = () => {
    setAdminSessionUnlocked(false);
    setUnlocked(false);
    setConfirmClearAll(false);
    setAdminNotice('');
    setAdminError('');
    setPinInput('');
    setPinError('');
  };

  const toggleFilter = (target) => {
    setFilter((prev) => (prev === target ? 'all' : target));
  };

  const handleClearAllWishes = () => {
    setAdminError('');
    setAdminNotice('');
    try {
      const cleared = clearAllWishes();
      setWishes(cleared);
      setConfirmClearAll(false);
      setAdminNotice('Semua komentar tamu telah dihapus.');
    } catch (err) {
      setConfirmClearAll(false);
      setAdminError(err?.message || 'Gagal menghapus semua komentar.');
    }
  };

  const handleResetWishes = () => {
    setAdminError('');
    setAdminNotice('');
    try {
      const restored = resetWishesToSample();
      setWishes(restored);
      setConfirmClearAll(false);
      setAdminNotice('Komentar contoh telah dipulihkan.');
    } catch (err) {
      setAdminError(err?.message || 'Gagal memulihkan komentar contoh.');
    }
  };

  const handleCopyItem = async (id, text) => {
    const ok = await copyTextSafe(text);
    if (ok) {
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? '' : prev));
      }, 1800);
    }
  };

  const handleSaveEvent = async (e) => {
    e.preventDefault();
    setEventError('');
    setEventNotice('');
    setSavingEvent(true);
    try {
      const { saved, cloudPromise } = saveEventSettings(eventForm);
      setEventForm(saved);
      if (getActiveFirebaseConfig()) {
        await cloudPromise;
        setEventNotice(
          'Pengaturan acara disimpan & disinkronkan ke Firebase Cloud (berlaku di semua HP tamu).'
        );
      } else {
        setEventNotice(
          'Pengaturan acara disimpan di browser ini. Hubungkan Firebase Cloud agar ikut berubah di HP semua tamu.'
        );
      }
    } catch (err) {
      setEventError(err?.message || 'Gagal menyimpan pengaturan acara.');
    } finally {
      setSavingEvent(false);
    }
  };

  const handleResetEvent = async () => {
    setEventError('');
    setEventNotice('');
    setSavingEvent(true);
    try {
      const { saved, cloudPromise } = resetEventSettings();
      setEventForm(saved);
      if (getActiveFirebaseConfig()) {
        await cloudPromise;
        setEventNotice('Pengaturan acara dikembalikan ke default & disinkronkan ke Cloud.');
      } else {
        setEventNotice('Pengaturan acara dikembalikan ke default (5 Januari 2027).');
      }
    } catch (err) {
      setEventError(err?.message || 'Gagal mereset pengaturan acara.');
    } finally {
      setSavingEvent(false);
    }
  };

  const handleAutoBuildMapUrl = () => {
    const query = (eventForm.addressFull || eventForm.venueNameId || '').trim();
    if (!query) {
      setEventError('Isi Nama Tempat atau Alamat Lengkap terlebih dahulu.');
      return;
    }
    setEventError('');
    setEventForm((prev) => ({
      ...prev,
      mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`,
    }));
  };

  const handleConnectCloud = async (e) => {
    e.preventDefault();
    setCloudError('');
    setCloudNotice('');
    setCloudBusy(true);
    try {
      const savedCfg = saveLocalFirebaseConfig(cloudInput);
      const res = await testAndPushInitialCloudSync({
        settings: getEventSettings(),
        adminPinHash: computeAdminPinHash(WEDDING_CONFIG.admin.pin),
        rsvpEntries: getRsvpEntries(),
        wishes: getWishes(),
      });
      await syncAllFromCloud();
      setCloudConfig({ ...savedCfg, source: 'local' });
      setCloudInput('');
      setCloudNotice(
        res.seeded
          ? `Terhubung ke "${savedCfg.projectId}" & data awal berhasil diunggah ke Firestore!`
          : `Terhubung ke "${savedCfg.projectId}"! Data disinkronkan (${res.rsvpCount} RSVP, ${res.wishCount} ucapan).`
      );
    } catch (err) {
      clearLocalFirebaseConfig();
      setCloudConfig(getActiveFirebaseConfig());
      setCloudError(
        `Gagal terhubung ke Firestore: ${err?.message || 'Periksa apiKey, projectId, dan Firestore Rules.'}`
      );
    } finally {
      setCloudBusy(false);
    }
  };

  const handleDisconnectCloud = () => {
    clearLocalFirebaseConfig();
    setCloudConfig(getActiveFirebaseConfig());
    setCloudNotice('Koneksi Firebase lokal diputus. Kembali ke Mode Lokal.');
    setCloudError('');
  };

  const previewConfig = deriveWeddingConfig(WEDDING_CONFIG, eventForm);

  const parsedGuests = guestNamesInput
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (!unlocked) {
    return (
      <article className="admin-card admin-lock-screen" aria-label="Kunci Dashboard Admin">
        <div className="admin-lock-border" aria-hidden="true" />
        <div className="admin-lock-icon-wrap">
          <LockIcon />
        </div>
        <p className="admin-eyebrow">ADMIN / DASHBOARD</p>
        <h1 className="admin-lock-title">Masukkan PIN Admin</h1>
        <p className="admin-lock-subtitle">
          Dashboard RSVP &amp; Komentar Tamu {WEDDING_CONFIG.coupleShort}
        </p>

        <form className="admin-lock-form" onSubmit={handleUnlock} noValidate>
          <input
            type="password"
            inputMode="numeric"
            className="admin-pin-input"
            placeholder="Masukkan PIN"
            aria-label="PIN Admin"
            value={pinInput}
            onChange={(e) => {
              setPinInput(e.target.value);
              if (pinError) setPinError('');
            }}
          />
          {pinError && (
            <p className="admin-pin-error" role="alert">
              {pinError}
            </p>
          )}
          <motion.button
            type="submit"
            className="admin-unlock-btn"
            whileHover={{
              y: -2,
              boxShadow: '0 12px 26px -8px rgba(223, 205, 157, 0.5)',
            }}
            whileTap={{ scale: 0.98 }}
          >
            Buka Dashboard
          </motion.button>
        </form>

        {WEDDING_CONFIG.admin.showPinHint && (
          <p className="admin-pin-hint">
            PIN preview: <strong>{WEDDING_CONFIG.admin.pin}</strong>
          </p>
        )}
      </article>
    );
  }

  const total = entries.length;
  const presentCount = entries.filter((item) => item.status === 'hadir').length;
  const absentCount = entries.filter((item) => item.status === 'tidak_hadir').length;
  const presentPct = total ? Math.round((presentCount / total) * 100) : 0;
  const absentPct = total ? 100 - presentPct : 0;

  const filteredEntries =
    filter === 'all' ? entries : entries.filter((item) => item.status === filter);
  const hasRealEntries = entries.some((item) => !item.isSample);
  const hasSampleEntries = entries.some((item) => item.isSample);

  const totalReactions = wishes.reduce((acc, wish) => {
    const counts = Object.values(wish.reactions || {});
    return acc + counts.reduce((sum, n) => sum + (Number(n) || 0), 0);
  }, 0);

  const eyebrowLabel =
    activeMenu === 'rsvp'
      ? 'ADMIN / RSVP'
      : activeMenu === 'komentar'
      ? 'ADMIN / KOMENTAR'
      : activeMenu === 'link'
      ? 'ADMIN / LINK TAMU'
      : 'ADMIN / ACARA';

  const headingLabel =
    activeMenu === 'rsvp'
      ? 'Kehadiran tamu'
      : activeMenu === 'komentar'
      ? 'Komentar tamu'
      : activeMenu === 'link'
      ? 'Buat link tamu'
      : 'Edit tanggal & lokasi';

  return (
    <article
      className="admin-card"
      aria-label={
        activeMenu === 'rsvp'
          ? 'Dashboard Admin Kehadiran Tamu'
          : activeMenu === 'komentar'
          ? 'Dashboard Admin Komentar Tamu'
          : activeMenu === 'link'
          ? 'Generator Link Undangan Tamu'
          : 'Pengaturan Tanggal dan Lokasi Acara'
      }
    >
      <header className="admin-header">
        <div className="admin-header-top">
          <p className="admin-eyebrow">{eyebrowLabel}</p>
          <button
            type="button"
            className="admin-lock-btn"
            onClick={handleLock}
            aria-label="Kunci dashboard admin"
            title="Kunci dashboard admin"
          >
            <LockIcon />
          </button>
        </div>

        <div className="admin-menu-tabs admin-menu-tabs--4" role="tablist" aria-label="Menu Admin">
          <button
            type="button"
            role="tab"
            aria-selected={activeMenu === 'rsvp'}
            className={`admin-menu-tab${
              activeMenu === 'rsvp' ? ' admin-menu-tab--active' : ''
            }`}
            onClick={() => switchMenu('rsvp')}
          >
            RSVP
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeMenu === 'komentar'}
            className={`admin-menu-tab${
              activeMenu === 'komentar' ? ' admin-menu-tab--active' : ''
            }`}
            onClick={() => switchMenu('komentar')}
          >
            Komentar
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeMenu === 'link'}
            className={`admin-menu-tab${
              activeMenu === 'link' ? ' admin-menu-tab--active' : ''
            }`}
            onClick={() => switchMenu('link')}
          >
            Link
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeMenu === 'acara'}
            className={`admin-menu-tab${
              activeMenu === 'acara' ? ' admin-menu-tab--active' : ''
            }`}
            onClick={() => switchMenu('acara')}
          >
            Acara
          </button>
        </div>

        <AnimatedWords
          key={activeMenu}
          as="h1"
          className="admin-heading"
          text={headingLabel}
        />
        <p className="admin-subtitle">
          {WEDDING_CONFIG.coupleShort} &nbsp;·&nbsp; {WEDDING_CONFIG.dateLong}
        </p>
      </header>

      {activeMenu === 'rsvp' ? (
        <>
          {/* Kartu Ringkasan KPI RSVP (overlap header) */}
          <div className="admin-kpi-grid" role="group" aria-label="Ringkasan kehadiran">
            <motion.button
              type="button"
              className={`admin-kpi-card admin-kpi-card--present${
                filter === 'hadir' ? ' admin-kpi-card--active' : ''
              }`}
              onClick={() => toggleFilter('hadir')}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              aria-pressed={filter === 'hadir'}
            >
              <span className="admin-kpi-label">Hadir</span>
              <div className="admin-kpi-bottom">
                <span className="admin-kpi-value">{presentCount}</span>
                <span className="admin-kpi-pct">{presentPct}%</span>
              </div>
            </motion.button>

            <motion.button
              type="button"
              className={`admin-kpi-card admin-kpi-card--absent${
                filter === 'tidak_hadir' ? ' admin-kpi-card--active' : ''
              }`}
              onClick={() => toggleFilter('tidak_hadir')}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              aria-pressed={filter === 'tidak_hadir'}
            >
              <span className="admin-kpi-label">Tidak hadir</span>
              <div className="admin-kpi-bottom">
                <span className="admin-kpi-value">{absentCount}</span>
                <span className="admin-kpi-pct">{absentPct}%</span>
              </div>
            </motion.button>
          </div>

          {/* Daftar Tamu RSVP */}
          <section className="admin-list-section" aria-label="Daftar tamu">
            <div className="admin-list-header">
              <h2 className="admin-list-title">Daftar tamu</h2>
              <div className="admin-list-meta">
                {filter !== 'all' && (
                  <button
                    type="button"
                    className="admin-filter-reset"
                    onClick={() => setFilter('all')}
                  >
                    Semua
                  </button>
                )}
                <span className="admin-list-count">{filteredEntries.length} jawaban</span>
              </div>
            </div>

            <div className="admin-guest-list">
              {filteredEntries.length === 0 ? (
                <p className="admin-empty">Belum ada data kehadiran pada filter ini.</p>
              ) : (
                filteredEntries.map((entry) => (
                  <div key={entry.id} className="admin-guest-row">
                    <div className="admin-guest-avatar" aria-hidden="true">
                      {entry.initials}
                    </div>
                    <span className="admin-guest-name">{entry.name}</span>
                    <span
                      className={`admin-status-badge admin-status-badge--${
                        entry.status === 'hadir' ? 'present' : 'absent'
                      }`}
                    >
                      {entry.status === 'hadir' ? 'Hadir' : 'Tidak hadir'}
                    </span>
                  </div>
                ))
              )}
            </div>
          </section>

          <footer className="admin-footer">
            <p className="admin-footer-note">
              {hasRealEntries
                ? 'Terhubung ke RSVP browser · Data tersimpan di perangkat ini'
                : 'Data contoh · Tersambung ke RSVP browser'}
            </p>
            <div className="admin-footer-actions">
              {hasSampleEntries && (
                <button
                  type="button"
                  className="admin-util-btn"
                  onClick={() => setEntries(clearSampleRsvpEntries())}
                >
                  Hapus data contoh
                </button>
              )}
              <button
                type="button"
                className="admin-util-btn"
                onClick={() => setEntries(resetRsvpToSample())}
              >
                Reset data contoh
              </button>
            </div>
          </footer>
        </>
      ) : activeMenu === 'komentar' ? (
        <>
          {/* Kartu Ringkasan KPI Komentar (overlap header) */}
          <div className="admin-kpi-grid" role="group" aria-label="Ringkasan komentar">
            <div className="admin-kpi-card admin-kpi-card--present admin-kpi-card--static">
              <span className="admin-kpi-label">Total komentar</span>
              <div className="admin-kpi-bottom">
                <span className="admin-kpi-value">{wishes.length}</span>
                <span className="admin-kpi-pct">ucapan</span>
              </div>
            </div>

            <div className="admin-kpi-card admin-kpi-card--neutral admin-kpi-card--static">
              <span className="admin-kpi-label">Total reaksi</span>
              <div className="admin-kpi-bottom">
                <span className="admin-kpi-value">{totalReactions}</span>
                <span className="admin-kpi-pct">emot</span>
              </div>
            </div>
          </div>

          {/* Toolbar Hapus Semua Komentar (Khusus Admin) */}
          <section className="admin-comments-toolbar" aria-label="Moderasi komentar">
            <motion.button
              type="button"
              className="admin-clear-all-btn"
              disabled={wishes.length === 0}
              onClick={() => {
                setAdminNotice('');
                setAdminError('');
                setConfirmClearAll((prev) => !prev);
              }}
              whileHover={wishes.length > 0 ? { y: -1 } : undefined}
              whileTap={wishes.length > 0 ? { scale: 0.98 } : undefined}
            >
              <svg
                width="16"
                height="16"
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
              <span>Hapus Semua Komentar</span>
            </motion.button>

            <AnimatePresence>
              {confirmClearAll && (
                <motion.div
                  className="admin-clear-confirm"
                  role="alertdialog"
                  aria-label="Konfirmasi hapus semua komentar"
                  initial={{ opacity: 0, y: -4, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: 'auto' }}
                  exit={{ opacity: 0, y: -4, height: 0 }}
                  transition={{ duration: 0.22 }}
                >
                  <p className="admin-clear-prompt">
                    Hapus semua ({wishes.length}) komentar ucapan tamu? Tindakan ini
                    tidak bisa dibatalkan.
                  </p>
                  <div className="admin-clear-actions">
                    <button
                      type="button"
                      className="admin-clear-cancel"
                      onClick={() => setConfirmClearAll(false)}
                    >
                      Batal
                    </button>
                    <button
                      type="button"
                      className="admin-clear-yes"
                      onClick={handleClearAllWishes}
                    >
                      Ya, Hapus Semua
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {adminError && (
              <p className="admin-notice admin-notice--error" role="alert">
                {adminError}
              </p>
            )}
            {!adminError && adminNotice && (
              <p className="admin-notice admin-notice--success" role="status">
                {adminNotice}
              </p>
            )}
          </section>

          {/* Daftar Komentar */}
          <section className="admin-list-section admin-list-section--compact" aria-label="Daftar komentar">
            <div className="admin-list-header">
              <h2 className="admin-list-title">Daftar komentar</h2>
              <span className="admin-list-count">{wishes.length} ucapan</span>
            </div>

            <div className="admin-guest-list">
              {wishes.length === 0 ? (
                <p className="admin-empty">Belum ada komentar tamu (0 ucapan).</p>
              ) : (
                wishes.map((wish) => {
                  const rxCount = Object.values(wish.reactions || {}).reduce(
                    (sum, n) => sum + (Number(n) || 0),
                    0
                  );
                  return (
                    <div key={wish.id} className="admin-comment-row">
                      <div className="admin-guest-avatar" aria-hidden="true">
                        {wish.initial || wish.name?.[0]?.toUpperCase() || '?'}
                      </div>
                      <div className="admin-comment-body">
                        <div className="admin-comment-top">
                          <span className="admin-guest-name">{wish.name}</span>
                          {rxCount > 0 && (
                            <span className="admin-reaction-pill">{rxCount} reaksi</span>
                          )}
                        </div>
                        <p className="admin-comment-message">
                          {renderRichWishMessage(wish.message)}
                        </p>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </section>

          <footer className="admin-footer">
            <p className="admin-footer-note">
              Panel moderasi khusus Admin · Tersambung ke Buku Tamu browser
            </p>
            <div className="admin-footer-actions">
              <button
                type="button"
                className="admin-util-btn"
                onClick={handleResetWishes}
              >
                Reset komentar contoh
              </button>
            </div>
          </footer>
        </>
      ) : activeMenu === 'link' ? (
        <>
          <section className="admin-link-section" aria-label="Buat Link Undangan Tamu">
            <div className="admin-link-field">
              <label className="admin-link-label" htmlFor="admin-base-url">
                Alamat Web Undangan
              </label>
              <input
                id="admin-base-url"
                type="url"
                className="admin-link-input"
                value={baseUrlInput}
                onChange={(e) => setBaseUrlInput(e.target.value)}
                placeholder="https://undangan-shofia-wildan.vercel.app"
              />
              <p className="admin-link-hint">
                Otomatis memakai alamat saat ini. Ubah ke domain online Anda setelah di-deploy.
              </p>
            </div>

            <div className="admin-link-field">
              <label className="admin-link-label" htmlFor="admin-guest-names">
                Daftar Nama Tamu (1 nama per baris)
              </label>
              <textarea
                id="admin-guest-names"
                className="admin-link-textarea"
                rows={4}
                value={guestNamesInput}
                onChange={(e) => setGuestNamesInput(e.target.value)}
                placeholder={'Contoh:\nAisyah Putri\nBudi Santoso & Pasangan'}
              />
            </div>

            {/* Pratinjau Kartu Share WhatsApp Dinamis */}
            <div className="wa-preview-box" aria-label="Pratinjau kartu share WhatsApp">
              <p className="wa-preview-heading">Pratinjau Kartu Share WhatsApp</p>
              <div className="wa-preview-card">
                <div className="wa-preview-image">
                  <div className="wa-preview-img-left">
                    <img
                      src="/assets/og-chibi-couple.png"
                      alt="Pasangan pengantin chibi"
                    />
                  </div>
                  <div className="wa-preview-img-right">
                    <span className="wa-preview-eyebrow">UNDANGAN PERNIKAHAN</span>
                    <strong className="wa-preview-names">{WEDDING_CONFIG.coupleShort}</strong>
                    <span className="wa-preview-rule" aria-hidden="true" />
                    <span className="wa-preview-date">
                      {WEDDING_CONFIG.dayName}, {WEDDING_CONFIG.dateLong}
                    </span>
                    <span className="wa-preview-venue">
                      {WEDDING_CONFIG.events.scheduleAr.venueSubId}
                    </span>
                    <div className="wa-preview-guest-pill">
                      <span>Kepada Yth.</span>
                      <strong>{parsedGuests[0] || 'Bapak/Ibu/Saudara/i'}</strong>
                    </div>
                  </div>
                </div>
                <div className="wa-preview-meta">
                  <strong className="wa-preview-meta-title">
                    Undangan Pernikahan {WEDDING_CONFIG.coupleShort} — Kepada Yth.{' '}
                    {parsedGuests[0] || 'Tamu Undangan'}
                  </strong>
                  <span className="wa-preview-meta-desc">
                    {WEDDING_CONFIG.dayName}, {WEDDING_CONFIG.dateLong} ·{' '}
                    {WEDDING_CONFIG.events.scheduleAr.venueSubId}
                  </span>
                  <span className="wa-preview-meta-domain">
                    {String(baseUrlInput || '').replace(/^https?:\/\//i, '').replace(/\/+$/, '') ||
                      'undangan.vercel.app'}
                  </span>
                </div>
              </div>
              <p className="admin-link-hint">
                Setelah di-deploy ke <strong>Vercel</strong>, kartu ini otomatis muncul dengan
                nama masing-masing tamu saat link dikirim ke WhatsApp.
              </p>
            </div>

            <div className="admin-list-header">
              <h2 className="admin-list-heading">Hasil Link</h2>
              <span className="admin-list-count">{parsedGuests.length} tamu</span>
            </div>

            <div className="admin-link-list">
              {parsedGuests.length === 0 ? (
                <p className="admin-empty-text">
                  Ketik minimal satu nama tamu di atas untuk membuat link otomatis.
                </p>
              ) : (
                parsedGuests.map((guestName, idx) => {
                  const inviteUrl = buildGuestInviteUrl(baseUrlInput, guestName);
                  const waMessage = buildWhatsAppMessage(guestName, inviteUrl, WEDDING_CONFIG);
                  const waShareUrl = `https://wa.me/?text=${encodeURIComponent(waMessage)}`;
                  const urlKey = `url-${idx}`;
                  const waKey = `wa-${idx}`;

                  return (
                    <div key={`${guestName}-${idx}`} className="admin-link-card">
                      <p className="admin-link-guest">{guestName}</p>
                      <p className="admin-link-url">{inviteUrl}</p>
                      <div className="admin-link-actions">
                        <button
                          type="button"
                          className="admin-link-btn admin-link-btn--secondary"
                          onClick={() => handleCopyItem(urlKey, inviteUrl)}
                        >
                          {copiedId === urlKey ? '✓ Link Tersalin' : 'Salin Link'}
                        </button>
                        <button
                          type="button"
                          className="admin-link-btn admin-link-btn--secondary"
                          onClick={() => handleCopyItem(waKey, waMessage)}
                        >
                          {copiedId === waKey ? '✓ Pesan Tersalin' : 'Salin Pesan WA'}
                        </button>
                        <a
                          href={waShareUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="admin-link-btn admin-link-btn--primary"
                        >
                          Kirim WA ↗
                        </a>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </section>

          <footer className="admin-footer">
            <p className="admin-footer-note">
              Setiap link otomatis mengisi nama tamu di Amplop Pembuka, RSVP &amp; Buku Tamu.
            </p>
          </footer>
        </>
      ) : (
        <>
          <section className="admin-acara-section" aria-label="Pengaturan Tanggal dan Lokasi Acara">
            {/* Status Cloud Firebase */}
            <div className={`admin-cloud-banner${cloudConfig ? ' admin-cloud-banner--active' : ''}`}>
              <div className="admin-cloud-banner-text">
                <strong>
                  {cloudConfig
                    ? `☁️ Cloud Aktif (${cloudConfig.projectId})`
                    : '📱 Mode Lokal (Belum Terhubung Cloud)'}
                </strong>
                <span>
                  {cloudConfig
                    ? 'Perubahan tanggal, lokasi, RSVP & komentar tersinkron ke semua HP tamu.'
                    : 'Hubungkan Firebase gratis agar editan terlihat di HP semua tamu.'}
                </span>
              </div>
              <button
                type="button"
                className="admin-cloud-toggle-btn"
                onClick={() => setShowCloudSetup((prev) => !prev)}
              >
                {showCloudSetup ? 'Tutup' : cloudConfig ? 'Kelola Cloud' : 'Hubungkan Firebase'}
              </button>
            </div>

            {cloudNotice && (
              <p className="admin-notice-banner" role="status">
                {cloudNotice}
              </p>
            )}
            {cloudError && (
              <p className="admin-error-banner" role="alert">
                {cloudError}
              </p>
            )}

            <AnimatePresence initial={false}>
              {showCloudSetup && (
                <motion.form
                  className="admin-cloud-box"
                  onSubmit={handleConnectCloud}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.24 }}
                >
                  <p className="admin-cloud-box-title">Koneksi Firebase Cloud Firestore</p>
                  <p className="admin-link-hint">
                    Tempel potongan <code>firebaseConfig</code> (berisi <code>apiKey</code> &amp;{' '}
                    <code>projectId</code>) dari Firebase Console → Project Settings → General.
                  </p>
                  <textarea
                    className="admin-link-textarea"
                    rows={4}
                    placeholder={`const firebaseConfig = {\n  apiKey: "AIza...",\n  projectId: "nama-project",\n};`}
                    value={cloudInput}
                    onChange={(e) => setCloudInput(e.target.value)}
                  />
                  <div className="admin-cloud-actions">
                    <button
                      type="submit"
                      className="admin-link-btn admin-link-btn--primary"
                      disabled={cloudBusy || !cloudInput.trim()}
                    >
                      {cloudBusy ? 'Menghubungkan…' : 'Hubungkan & Sinkronkan Cloud'}
                    </button>
                    {cloudConfig && (
                      <>
                        <button
                          type="button"
                          className="admin-link-btn admin-link-btn--secondary"
                          onClick={() =>
                            handleCopyItem('env', formatFirebaseEnvSnippet(cloudConfig))
                          }
                        >
                          {copiedId === 'env' ? '✓ Kode .env Tersalin' : 'Salin Kode .env'}
                        </button>
                        {cloudConfig.source === 'local' && (
                          <button
                            type="button"
                            className="admin-link-btn admin-link-btn--danger"
                            onClick={handleDisconnectCloud}
                          >
                            Putuskan Cloud
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            {/* Form Edit Tanggal, Jam & Lokasi */}
            <form className="admin-acara-form" onSubmit={handleSaveEvent} noValidate>
              <div className="admin-link-field">
                <label className="admin-link-label" htmlFor="acara-date">
                  Tanggal Pernikahan
                </label>
                <input
                  id="acara-date"
                  type="date"
                  className="admin-link-input"
                  value={eventForm.isoDate}
                  onChange={(e) =>
                    setEventForm((prev) => ({ ...prev, isoDate: e.target.value }))
                  }
                />
                <div className="admin-date-preview" aria-live="polite">
                  <span>{previewConfig.events.scheduleAr.dateSubId}</span>
                  <span lang="ar" dir="rtl">
                    {previewConfig.events.scheduleAr.month} · {previewConfig.events.scheduleAr.day} ·{' '}
                    {previewConfig.events.scheduleAr.year}
                  </span>
                </div>
              </div>

              <div className="admin-time-row">
                <div className="admin-link-field">
                  <label className="admin-link-label" htmlFor="acara-akad">
                    Jam Akad (WIB)
                  </label>
                  <input
                    id="acara-akad"
                    type="time"
                    className="admin-link-input"
                    value={eventForm.akadTime24}
                    onChange={(e) =>
                      setEventForm((prev) => ({ ...prev, akadTime24: e.target.value }))
                    }
                  />
                </div>
                <div className="admin-link-field">
                  <label className="admin-link-label" htmlFor="acara-resepsi">
                    Jam Resepsi (WIB)
                  </label>
                  <input
                    id="acara-resepsi"
                    type="time"
                    className="admin-link-input"
                    value={eventForm.receptionTime24}
                    onChange={(e) =>
                      setEventForm((prev) => ({ ...prev, receptionTime24: e.target.value }))
                    }
                  />
                </div>
              </div>

              <div className="admin-link-field">
                <label className="admin-link-label" htmlFor="acara-venue-id">
                  Nama Tempat (Bahasa Indonesia)
                </label>
                <input
                  id="acara-venue-id"
                  type="text"
                  className="admin-link-input"
                  maxLength={120}
                  value={eventForm.venueNameId}
                  onChange={(e) =>
                    setEventForm((prev) => ({ ...prev, venueNameId: e.target.value }))
                  }
                  placeholder="Contoh: Gedung Serbaguna / Kediaman Mempelai Wanita"
                />
              </div>

              <div className="admin-link-field">
                <label className="admin-link-label" htmlFor="acara-venue-ar">
                  Nama Tempat (Bahasa Arab)
                </label>
                <input
                  id="acara-venue-ar"
                  type="text"
                  dir="rtl"
                  lang="ar"
                  className="admin-link-input admin-link-input--ar"
                  maxLength={120}
                  value={eventForm.venueNameAr}
                  onChange={(e) =>
                    setEventForm((prev) => ({ ...prev, venueNameAr: e.target.value }))
                  }
                  placeholder="منزل العروس"
                />
                <div className="admin-preset-chips">
                  {VENUE_AR_PRESETS.map((preset) => (
                    <button
                      key={preset.ar}
                      type="button"
                      className={`admin-preset-chip${
                        eventForm.venueNameAr === preset.ar ? ' admin-preset-chip--active' : ''
                      }`}
                      onClick={() =>
                        setEventForm((prev) => ({ ...prev, venueNameAr: preset.ar }))
                      }
                    >
                      <span lang="ar" dir="rtl">{preset.ar}</span>
                      <span>{preset.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="admin-link-field">
                <label className="admin-link-label" htmlFor="acara-address">
                  Alamat Lengkap
                </label>
                <textarea
                  id="acara-address"
                  className="admin-link-textarea"
                  rows={2}
                  maxLength={300}
                  value={eventForm.addressFull}
                  onChange={(e) =>
                    setEventForm((prev) => ({ ...prev, addressFull: e.target.value }))
                  }
                  placeholder="Contoh: Jl. Sumber Waras 13/02, Malang"
                />
              </div>

              <div className="admin-link-field">
                <label className="admin-link-label" htmlFor="acara-map-url">
                  Link Google Maps (opsional)
                </label>
                <input
                  id="acara-map-url"
                  type="url"
                  className="admin-link-input"
                  maxLength={500}
                  value={eventForm.mapUrl}
                  onChange={(e) =>
                    setEventForm((prev) => ({ ...prev, mapUrl: e.target.value }))
                  }
                  placeholder="https://maps.app.goo.gl/..."
                />
                <button
                  type="button"
                  className="admin-link-btn admin-link-btn--secondary admin-auto-map-btn"
                  onClick={handleAutoBuildMapUrl}
                >
                  Buat Link Maps Otomatis dari Alamat
                </button>
              </div>

              {eventNotice && (
                <p className="admin-notice-banner" role="status">
                  {eventNotice}
                </p>
              )}
              {eventError && (
                <p className="admin-error-banner" role="alert">
                  {eventError}
                </p>
              )}

              <div className="admin-acara-submit-row">
                <button
                  type="submit"
                  className="admin-acara-save-btn"
                  disabled={savingEvent}
                >
                  {savingEvent ? 'Menyimpan…' : 'Simpan Pengaturan Acara'}
                </button>
                <button
                  type="button"
                  className="admin-util-btn"
                  disabled={savingEvent}
                  onClick={handleResetEvent}
                >
                  Reset ke Default
                </button>
              </div>
            </form>
          </section>

          <footer className="admin-footer">
            <p className="admin-footer-note">
              Otomatis memperbarui Sampul, Tanggal Arab, Hitung Mundur, Google Calendar, Lokasi &amp; Pesan WA.
            </p>
          </footer>
        </>
      )}
    </article>
  );
}
