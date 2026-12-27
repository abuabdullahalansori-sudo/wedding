import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import { AnimatePresence, motion } from 'motion/react';

let youtubeApiPromise = null;

/**
 * Ekstrak ID video YouTube dari berbagai format URL:
 * music.youtube.com/watch?v=, youtube.com/watch?v=, youtu.be/, embed/, shorts/
 */
export function extractYouTubeVideoId(url) {
  if (!url || typeof url !== 'string') return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./i, '').toLowerCase();

    if (host === 'youtu.be') {
      const id = parsed.pathname.split('/').filter(Boolean)[0];
      return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
    }

    if (
      host === 'youtube.com' ||
      host === 'music.youtube.com' ||
      host === 'm.youtube.com' ||
      host === 'youtube-nocookie.com'
    ) {
      const v = parsed.searchParams.get('v');
      if (v && /^[a-zA-Z0-9_-]{11}$/.test(v)) return v;

      const segments = parsed.pathname.split('/').filter(Boolean);
      const idx = segments.findIndex((seg) =>
        ['embed', 'shorts', 'live', 'v'].includes(seg.toLowerCase())
      );
      if (idx !== -1 && segments[idx + 1] && /^[a-zA-Z0-9_-]{11}$/.test(segments[idx + 1])) {
        return segments[idx + 1];
      }
    }
  } catch {
    // Fallback regex jika URL tidak lengkap
    const match = trimmed.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([a-zA-Z0-9_-]{11})/);
    if (match) return match[1];
  }

  return null;
}

function loadYouTubeIframeApi() {
  if (typeof window === 'undefined') return Promise.reject(new Error('No window'));
  if (window.YT && typeof window.YT.Player === 'function') {
    return Promise.resolve(window.YT);
  }
  if (youtubeApiPromise) return youtubeApiPromise;

  youtubeApiPromise = new Promise((resolve, reject) => {
    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevCallback === 'function') {
        try {
          prevCallback();
        } catch {
          // ignore previous handler errors
        }
      }
      resolve(window.YT);
    };

    const existingScript = document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!existingScript) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      tag.onerror = () => {
        youtubeApiPromise = null;
        reject(new Error('Gagal memuat YouTube IFrame API'));
      };
      document.head.appendChild(tag);
    }
  });

  return youtubeApiPromise;
}

const ARABIC_CHAR_RE = /[\u0600-\u06FF]/;

/**
 * Pemutar musik latar Nasyid tanpa dependensi tambahan.
 * Mendukung link YouTube / YouTube Music (via YouTube IFrame API)
 * maupun link file audio langsung (.mp3 / .m4a / .ogg / .wav).
 */
export const BackgroundMusicPlayer = forwardRef(function BackgroundMusicPlayer(
  { config, visible },
  ref
) {
  const isEnabled = Boolean(config?.enabled && config?.url);
  const videoId = useMemo(
    () => (isEnabled ? extractYouTubeVideoId(config.url) : null),
    [isEnabled, config?.url]
  );
  const isYouTube = Boolean(videoId);
  const targetVolume = Math.max(0, Math.min(100, Number(config?.targetVolume ?? 65)));
  const shouldLoop = config?.loop !== false;
  const isArabicTitle = ARABIC_CHAR_RE.test(config?.title || '');

  const ytHostRef = useRef(null);
  const ytPlayerRef = useRef(null);
  const audioRef = useRef(null);
  const fadeTimerRef = useRef(null);
  const pillTimerRef = useRef(null);

  const isReadyRef = useRef(false);
  const pendingPlayRef = useRef(false);
  const isPlayingRef = useRef(false);
  const manuallyPausedRef = useRef(false);
  const wasPlayingBeforeHideRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [showPill, setShowPill] = useState(false);
  const [errorCode, setErrorCode] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const clearFadeTimer = useCallback(() => {
    if (fadeTimerRef.current) {
      window.clearInterval(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  }, []);

  const showNowPlayingPill = useCallback((durationMs = 4500) => {
    if (pillTimerRef.current) {
      window.clearTimeout(pillTimerRef.current);
    }
    setShowPill(true);
    if (durationMs > 0) {
      pillTimerRef.current = window.setTimeout(() => {
        setShowPill(false);
      }, durationMs);
    }
  }, []);

  const startFadeIn = useCallback(() => {
    clearFadeTimer();
    const steps = 15;
    let currentStep = 0;

    if (isYouTube && ytPlayerRef.current && typeof ytPlayerRef.current.setVolume === 'function') {
      try {
        ytPlayerRef.current.setVolume(0);
      } catch {
        return;
      }
      fadeTimerRef.current = window.setInterval(() => {
        currentStep += 1;
        const vol = Math.round((targetVolume * currentStep) / steps);
        try {
          ytPlayerRef.current?.setVolume(vol);
        } catch {
          clearFadeTimer();
          return;
        }
        if (currentStep >= steps) {
          clearFadeTimer();
        }
      }, 100);
      return;
    }

    if (!isYouTube && audioRef.current) {
      const audio = audioRef.current;
      audio.volume = 0;
      const targetFloat = targetVolume / 100;
      fadeTimerRef.current = window.setInterval(() => {
        currentStep += 1;
        audio.volume = Math.min(1, (targetFloat * currentStep) / steps);
        if (currentStep >= steps) {
          clearFadeTimer();
        }
      }, 100);
    }
  }, [clearFadeTimer, isYouTube, targetVolume]);

  const setPlayingState = useCallback((playing) => {
    isPlayingRef.current = playing;
    setIsPlaying(playing);
  }, []);

  const playFromGesture = useCallback(() => {
    if (!isEnabled) return;
    manuallyPausedRef.current = false;
    wasPlayingBeforeHideRef.current = false;
    setErrorCode(null);
    setErrorMessage('');

    if (isYouTube) {
      if (!isReadyRef.current || !ytPlayerRef.current) {
        pendingPlayRef.current = true;
        return;
      }
      try {
        ytPlayerRef.current.unMute?.();
        ytPlayerRef.current.setVolume?.(0);
        ytPlayerRef.current.playVideo();
        startFadeIn();
        setPlayingState(true);
        showNowPlayingPill(4500);
      } catch {
        pendingPlayRef.current = true;
      }
      return;
    }

    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          startFadeIn();
          setPlayingState(true);
          showNowPlayingPill(4500);
        })
        .catch(() => {
          setPlayingState(false);
        });
    } else {
      startFadeIn();
      setPlayingState(true);
      showNowPlayingPill(4500);
    }
  }, [isEnabled, isYouTube, setPlayingState, showNowPlayingPill, startFadeIn]);

  const pause = useCallback(
    (isSystemPause = false) => {
      clearFadeTimer();
      pendingPlayRef.current = false;
      if (!isSystemPause) {
        manuallyPausedRef.current = true;
        wasPlayingBeforeHideRef.current = false;
      }

      if (isYouTube) {
        try {
          ytPlayerRef.current?.pauseVideo?.();
        } catch {
          // ignore
        }
      } else if (audioRef.current) {
        audioRef.current.pause();
      }
      setPlayingState(false);
    },
    [clearFadeTimer, isYouTube, setPlayingState]
  );

  const toggle = useCallback(() => {
    if (isPlayingRef.current) {
      pause(false);
    } else {
      playFromGesture();
    }
  }, [pause, playFromGesture]);

  useImperativeHandle(
    ref,
    () => ({
      playFromGesture,
      pause: () => pause(false),
      toggle,
    }),
    [pause, playFromGesture, toggle]
  );

  // Inisialisasi YouTube IFrame Player API untuk preloading saat Amplop Pembuka tampil
  useEffect(() => {
    if (!isEnabled || !isYouTube || !videoId || !ytHostRef.current) {
      return undefined;
    }

    let cancelled = false;
    isReadyRef.current = false;

    const mountNode = document.createElement('div');
    mountNode.id = `yt-nasyid-${videoId}`;
    ytHostRef.current.innerHTML = '';
    ytHostRef.current.appendChild(mountNode);

    loadYouTubeIframeApi()
      .then((YT) => {
        if (cancelled || !mountNode.isConnected) return;
        const player = new YT.Player(mountNode, {
          width: '1',
          height: '1',
          videoId,
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            iv_load_policy: 3,
            modestbranding: 1,
            playsinline: 1,
            rel: 0,
            loop: shouldLoop ? 1 : 0,
            playlist: videoId,
            origin: window.location.origin,
          },
          events: {
            onReady: () => {
              if (cancelled) return;
              isReadyRef.current = true;
              if (pendingPlayRef.current && !manuallyPausedRef.current) {
                pendingPlayRef.current = false;
                try {
                  player.unMute?.();
                  player.setVolume?.(0);
                  player.playVideo();
                  startFadeIn();
                  setPlayingState(true);
                  showNowPlayingPill(4500);
                } catch {
                  setPlayingState(false);
                }
              }
            },
            onStateChange: (event) => {
              if (cancelled || !window.YT?.PlayerState) return;
              const { PLAYING, PAUSED, ENDED, CUED } = window.YT.PlayerState;
              if (event.data === PLAYING) {
                setErrorCode(null);
                setErrorMessage('');
                setPlayingState(true);
              } else if (event.data === PAUSED || event.data === CUED) {
                clearFadeTimer();
                setPlayingState(false);
              } else if (event.data === ENDED) {
                if (shouldLoop && !manuallyPausedRef.current) {
                  try {
                    player.seekTo(0);
                    player.playVideo();
                  } catch {
                    setPlayingState(false);
                  }
                } else {
                  setPlayingState(false);
                }
              }
            },
            onError: (event) => {
              if (cancelled) return;
              const code = event?.data ?? 'unknown';
              clearFadeTimer();
              pendingPlayRef.current = false;
              setPlayingState(false);
              setErrorCode(String(code));
              setErrorMessage('Musik sedang tidak tersedia');
              showNowPlayingPill(6000);
            },
          },
        });
        ytPlayerRef.current = player;
      })
      .catch(() => {
        if (cancelled) return;
        setErrorCode('api_load_failed');
        setErrorMessage('Musik sedang tidak tersedia');
      });

    return () => {
      cancelled = true;
      isReadyRef.current = false;
      clearFadeTimer();
      try {
        ytPlayerRef.current?.destroy?.();
      } catch {
        // ignore destroy errors
      }
      ytPlayerRef.current = null;
      if (ytHostRef.current) {
        ytHostRef.current.innerHTML = '';
      }
    };
  }, [
    clearFadeTimer,
    isEnabled,
    isYouTube,
    setPlayingState,
    shouldLoop,
    showNowPlayingPill,
    startFadeIn,
    videoId,
  ]);

  // Auto-pause saat pengguna berpindah tab/aplikasi & lanjutkan lagi saat kembali
  useEffect(() => {
    if (!isEnabled) return undefined;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (isPlayingRef.current) {
          wasPlayingBeforeHideRef.current = true;
          pause(true);
        }
      } else if (wasPlayingBeforeHideRef.current && !manuallyPausedRef.current) {
        wasPlayingBeforeHideRef.current = false;
        playFromGesture();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isEnabled, pause, playFromGesture]);

  useEffect(() => {
    return () => {
      clearFadeTimer();
      if (pillTimerRef.current) {
        window.clearTimeout(pillTimerRef.current);
      }
    };
  }, [clearFadeTimer]);

  if (!isEnabled) return null;

  const pillText = errorMessage || config.title || 'Nasyid Pernikahan';

  return (
    <>
      {isYouTube ? (
        <div
          ref={ytHostRef}
          className="music-yt-host"
          aria-hidden="true"
          data-youtube-id={videoId}
        />
      ) : (
        <audio
          ref={audioRef}
          src={config.url}
          loop={shouldLoop}
          playsInline
          preload="metadata"
          onPlay={() => {
            setErrorCode(null);
            setErrorMessage('');
            setPlayingState(true);
          }}
          onPause={() => setPlayingState(false)}
          onError={() => {
            clearFadeTimer();
            setPlayingState(false);
            setErrorCode('audio_error');
            setErrorMessage('Musik sedang tidak tersedia');
            showNowPlayingPill(6000);
          }}
        />
      )}

      <AnimatePresence>
        {visible && (
          <motion.div
            className="music-fab-wrap"
            initial={{ opacity: 0, y: 14, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.92 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <AnimatePresence>
              {showPill && (
                <motion.div
                  className={`music-now-playing${errorMessage ? ' music-now-playing--error' : ''}`}
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 8 }}
                  transition={{ duration: 0.24 }}
                >
                  <span className="music-now-dot" aria-hidden="true" />
                  <span
                    className="music-now-text"
                    lang={!errorMessage && isArabicTitle ? 'ar' : undefined}
                    dir={!errorMessage && isArabicTitle ? 'rtl' : undefined}
                  >
                    {pillText}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              type="button"
              className={`music-fab${isPlaying ? ' music-fab--playing' : ''}${
                errorCode ? ' music-fab--error' : ''
              }`}
              onClick={toggle}
              aria-label={isPlaying ? 'Jeda musik nasyid' : 'Putar musik nasyid'}
              aria-pressed={isPlaying}
              data-music-state={isPlaying ? 'playing' : 'paused'}
              data-music-error={errorCode || ''}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
            >
              <span className="music-fab-ring" aria-hidden="true" />
              {isPlaying ? (
                <span className="music-eq" aria-hidden="true">
                  <span className="music-eq-bar music-eq-bar--1" />
                  <span className="music-eq-bar music-eq-bar--2" />
                  <span className="music-eq-bar music-eq-bar--3" />
                </span>
              ) : (
                <svg
                  className="music-fab-icon"
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 18V6l11-2v12" />
                  <circle cx="6.5" cy="18" r="2.5" />
                  <circle cx="17.5" cy="16" r="2.5" />
                  <line x1="3" y1="3" x2="21" y2="21" />
                </svg>
              )}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
});
