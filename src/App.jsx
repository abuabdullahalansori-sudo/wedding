import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { WeddingSettingsProvider, useWeddingConfig } from './lib/weddingSettings';
import { SmoothScrollProvider, useLenis } from './lib/smoothScroll';
import { AdminDashboard } from './components/AdminDashboard';
import { BackgroundMusicPlayer } from './components/BackgroundMusicPlayer';
import { BigDaySection } from './components/BigDaySection';
import { CoverSection } from './components/CoverSection';
import { GuestbookSection } from './components/GuestbookSection';
import { LocationModal } from './components/LocationModal';
import { OpeningModal } from './components/OpeningModal';
import { GoldSprig, LockIcon } from './components/Ornaments';
import { RevealBlock } from './components/motion/RevealBlock';

function getInitialQueryParams(defaultGuestName = 'Tamu Undangan') {
  if (typeof window === 'undefined') {
    return {
      rawGuestParam: '',
      displayGuestName: defaultGuestName,
      skipIntro: false,
    };
  }
  const params = new URLSearchParams(window.location.search);
  const rawTo = params.get('to');
  const rawGuestParam = rawTo && rawTo.trim() ? rawTo.trim() : '';
  const displayGuestName = rawGuestParam || defaultGuestName;
  const skipIntro = params.get('skipIntro') === '1';
  return { rawGuestParam, displayGuestName, skipIntro };
}

function checkIsAdminUrl() {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('admin') === '1' || window.location.hash === '#admin';
}

function getAdminMenuFromUrl() {
  if (typeof window === 'undefined') return 'rsvp';
  const params = new URLSearchParams(window.location.search);
  const menu = params.get('menu');
  if (menu === 'komentar' || menu === 'link' || menu === 'acara') return menu;
  return 'rsvp';
}

function AppContent() {
  const WEDDING_CONFIG = useWeddingConfig();
  const { rawGuestParam, displayGuestName, skipIntro } = useMemo(
    () => getInitialQueryParams(WEDDING_CONFIG.defaultGuestName),
    [WEDDING_CONFIG.defaultGuestName]
  );
  const lenis = useLenis();
  const [isAdminView, setIsAdminView] = useState(checkIsAdminUrl);
  const [adminMenu, setAdminMenu] = useState(getAdminMenuFromUrl);
  const [showOpening, setShowOpening] = useState(() => !skipIntro && !checkIsAdminUrl());
  const [isClosing, setIsClosing] = useState(false);
  const [openingKey, setOpeningKey] = useState(0);
  const [activeLocation, setActiveLocation] = useState(null);
  const [showHiddenMenu, setShowHiddenMenu] = useState(false);
  const musicPlayerRef = useRef(null);
  const tapCountRef = useRef(0);
  const tapTimerRef = useRef(null);

  useEffect(() => {
    const syncRoute = () => {
      setIsAdminView(checkIsAdminUrl());
      setAdminMenu(getAdminMenuFromUrl());
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
      if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!showHiddenMenu) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setShowHiddenMenu(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [showHiddenMenu]);

  const isOverlayOpen =
    (!isAdminView && showOpening) || Boolean(activeLocation) || showHiddenMenu;

  useEffect(() => {
    document.body.style.overflow = isOverlayOpen ? 'hidden' : '';
    if (isOverlayOpen) {
      lenis?.stop();
    } else {
      lenis?.start();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOverlayOpen, lenis]);

  const navigateAdmin = (open, menu = 'rsvp') => {
    setActiveLocation(null);
    setShowHiddenMenu(false);
    const url = new URL(window.location.href);
    if (open) {
      musicPlayerRef.current?.pause();
      url.searchParams.set('admin', '1');
      url.searchParams.set('menu', menu);
      url.hash = '';
      setShowOpening(false);
      setIsClosing(false);
      setAdminMenu(menu);
    } else {
      url.searchParams.delete('admin');
      url.searchParams.delete('menu');
      if (url.hash === '#admin') url.hash = '';
    }
    window.history.pushState({}, '', url.toString());
    setIsAdminView(open);
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  };

  const handleOpenInvitation = () => {
    musicPlayerRef.current?.playFromGesture();
    setIsClosing(true);
    window.setTimeout(() => {
      setShowOpening(false);
      setIsClosing(false);
    }, 500);
  };

  const handleReplayOpening = () => {
    setActiveLocation(null);
    setShowHiddenMenu(false);
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
    setOpeningKey((prev) => prev + 1);
    setIsClosing(false);
    setShowOpening(true);
  };

  // Ketuk 5× cepat pada teks footer untuk membuka menu tersembunyi Admin & Replay
  const handleFooterTap = () => {
    tapCountRef.current += 1;
    if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current);

    if (tapCountRef.current >= 5) {
      tapCountRef.current = 0;
      setShowHiddenMenu(true);
      return;
    }

    tapTimerRef.current = window.setTimeout(() => {
      tapCountRef.current = 0;
    }, 2500);
  };

  if (isAdminView) {
    return (
      <main className="invitation-shell invitation-shell--admin">
        <div className="invitation-stage">
          <AdminDashboard initialMenu={adminMenu} />

          <div className="preview-controls">
            <motion.button
              type="button"
              className="replay-intro-btn"
              onClick={() => navigateAdmin(false)}
              whileHover={{
                y: -2,
                boxShadow: '0 10px 26px -10px rgba(215, 181, 116, 0.55)',
              }}
              whileTap={{ scale: 0.97 }}
            >
              ← Kembali ke Undangan
            </motion.button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <>
      {showOpening && (
        <OpeningModal
          key={openingKey}
          guestName={displayGuestName}
          isClosing={isClosing}
          onOpenInvitation={handleOpenInvitation}
        />
      )}

      {(!showOpening || isClosing) && (
        <main className="invitation-shell">
          <div className="invitation-stage">
            <div className="invitation-canvas">
              <div className="editorial-depth-layer" aria-hidden="true" />
              <div className="editorial-grain-layer" aria-hidden="true" />
              <CoverSection />
              <BigDaySection
                initialGuestName={rawGuestParam}
                onOpenLocation={setActiveLocation}
              />
              <GuestbookSection initialGuestName={rawGuestParam} />

              {/* Penutup & Ucapan Terima Kasih */}
              <RevealBlock
                as="section"
                className="closing-section"
                aria-label="Penutup Undangan"
                amount={0.2}
                hover="none"
              >
                <div className="closing-sprig">
                  <GoldSprig />
                </div>
                <p className="closing-message">{WEDDING_CONFIG.closing.message}</p>
                <p className="closing-label">{WEDDING_CONFIG.closing.signatureLabel}</p>
                <p className="closing-couple">{WEDDING_CONFIG.closing.coupleName}</p>
              </RevealBlock>

              <footer className="invitation-footer">
                <button
                  type="button"
                  className="invitation-footer-trigger"
                  onClick={handleFooterTap}
                  style={{
                    touchAction: 'manipulation',
                    userSelect: 'none',
                    WebkitTapHighlightColor: 'transparent',
                    padding: '12px 24px',
                  }}
                  aria-label="Shofia dan Wildan, 5 Januari 2027"
                >
                  {WEDDING_CONFIG.coupleShort} &nbsp;·&nbsp; {WEDDING_CONFIG.dateLong}
                </button>
              </footer>
            </div>
          </div>
        </main>
      )}

      <LocationModal
        locationTarget={activeLocation}
        onClose={() => setActiveLocation(null)}
      />

      <BackgroundMusicPlayer
        ref={musicPlayerRef}
        config={WEDDING_CONFIG.music}
        visible={!showOpening || isClosing}
      />

      {/* Menu Tersembunyi Pengelola (dibuka dengan 5× ketuk footer atau URL ?admin=1) */}
      <AnimatePresence>
        {showHiddenMenu && (
          <motion.div
            className="hidden-menu-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Menu Pengelola"
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setShowHiddenMenu(false)}
          >
            <motion.div
              className="hidden-menu-card"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="hidden-menu-icon">
                <LockIcon />
              </div>
              <p className="hidden-menu-eyebrow">MENU TERSEMBUNYI</p>
              <h2 className="hidden-menu-title">Menu Pengelola</h2>

              <div className="hidden-menu-actions">
                <motion.button
                  type="button"
                  className="hidden-menu-btn hidden-menu-btn--primary"
                  onClick={() => navigateAdmin(true, 'rsvp')}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Admin RSVP
                </motion.button>
                <motion.button
                  type="button"
                  className="hidden-menu-btn hidden-menu-btn--primary"
                  onClick={() => navigateAdmin(true, 'komentar')}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Admin Komentar
                </motion.button>
                <motion.button
                  type="button"
                  className="hidden-menu-btn hidden-menu-btn--primary"
                  onClick={() => navigateAdmin(true, 'link')}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Buat Link Tamu
                </motion.button>
                <motion.button
                  type="button"
                  className="hidden-menu-btn hidden-menu-btn--primary"
                  onClick={() => navigateAdmin(true, 'acara')}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Edit Tanggal &amp; Lokasi
                </motion.button>
                <motion.button
                  type="button"
                  className="hidden-menu-btn hidden-menu-btn--secondary"
                  onClick={handleReplayOpening}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Ulangi Amplop Pembuka
                </motion.button>
              </div>

              <button
                type="button"
                className="hidden-menu-close"
                onClick={() => setShowHiddenMenu(false)}
              >
                Tutup
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function App() {
  return (
    <WeddingSettingsProvider>
      <SmoothScrollProvider>
        <AppContent />
      </SmoothScrollProvider>
    </WeddingSettingsProvider>
  );
}

export default App;
