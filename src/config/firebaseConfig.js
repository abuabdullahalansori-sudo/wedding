/**
 * Konfigurasi Firebase Cloud Firestore untuk sinkronisasi online:
 * - Pengaturan Tanggal, Jam & Lokasi Acara
 * - Kehadiran RSVP semua tamu
 * - Komentar & Reaksi Buku Tamu
 *
 * Project Firebase "web-pernikahan-5e1c9" sudah terpasang permanen sebagai nilai default.
 * Saat deploy ke Vercel/Netlify, Anda juga dapat menimpanya lewat Environment Variables VITE_FIREBASE_*.
 */
export const FIREBASE_CONFIG_STORAGE_KEY = 'undangan_wildan_shofia_firebase_cfg_v1';

export const STATIC_FIREBASE_CONFIG = {
  apiKey:
    import.meta.env.VITE_FIREBASE_API_KEY ||
    'AIzaSyBlFSEspmwKWunlgAH-GxI-4TjsekZKRqQ',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'web-pernikahan-5e1c9',
  authDomain:
    import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ||
    'web-pernikahan-5e1c9.firebaseapp.com',
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ||
    'web-pernikahan-5e1c9.firebasestorage.app',
  messagingSenderId:
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '590277771796',
  appId:
    import.meta.env.VITE_FIREBASE_APP_ID ||
    '1:590277771796:web:49202edbb9c413e6329d01',
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || 'G-CS08Y1GR72',
};

function sanitizeConfig(cfg) {
  if (!cfg || typeof cfg !== 'object') return null;
  const apiKey = String(cfg.apiKey || '').trim();
  const projectId = String(cfg.projectId || '').trim();
  if (!apiKey || !projectId) return null;
  return {
    apiKey,
    projectId,
    authDomain: String(cfg.authDomain || `${projectId}.firebaseapp.com`).trim(),
    storageBucket: String(cfg.storageBucket || '').trim(),
    messagingSenderId: String(cfg.messagingSenderId || '').trim(),
    appId: String(cfg.appId || '').trim(),
    measurementId: String(cfg.measurementId || '').trim(),
  };
}

/**
 * Mengurai teks firebaseConfig dari Firebase Console:
 * mendukung format JSON murni maupun potongan JS `const firebaseConfig = { apiKey: "...", ... };`
 */
export function parseFirebaseConfigInput(rawInput) {
  const text = String(rawInput || '').trim();
  if (!text) return null;

  try {
    const parsed = JSON.parse(text);
    const clean = sanitizeConfig(parsed);
    if (clean) return clean;
  } catch {
    // lanjut parsing regex potongan JS
  }

  const pick = (key) => {
    const re = new RegExp(`["']?${key}["']?\\s*[:=]\\s*["']([^"']+)["']`, 'i');
    const match = text.match(re);
    return match ? match[1].trim() : '';
  };

  return sanitizeConfig({
    apiKey: pick('apiKey'),
    projectId: pick('projectId'),
    authDomain: pick('authDomain'),
    storageBucket: pick('storageBucket'),
    messagingSenderId: pick('messagingSenderId'),
    appId: pick('appId'),
    measurementId: pick('measurementId'),
  });
}

export function getActiveFirebaseConfig() {
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(FIREBASE_CONFIG_STORAGE_KEY);
      if (raw) {
        const clean = sanitizeConfig(JSON.parse(raw));
        if (clean) return { ...clean, source: 'local' };
      }
    } catch {
      // fallback ke config permanen
    }
  }

  const fromEnv = sanitizeConfig(STATIC_FIREBASE_CONFIG);
  if (fromEnv) return { ...fromEnv, source: 'env' };

  return null;
}

export function isFirebaseConfigured() {
  return Boolean(getActiveFirebaseConfig());
}

export function saveLocalFirebaseConfig(rawInput) {
  const clean = parseFirebaseConfigInput(rawInput);
  if (!clean) {
    throw new Error(
      'Format firebaseConfig tidak valid. Pastikan berisi apiKey dan projectId dari Firebase Console.'
    );
  }
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(FIREBASE_CONFIG_STORAGE_KEY, JSON.stringify(clean));
    window.dispatchEvent(new CustomEvent('undangan:cloud-updated'));
  }
  return clean;
}

export function clearLocalFirebaseConfig() {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(FIREBASE_CONFIG_STORAGE_KEY);
    window.dispatchEvent(new CustomEvent('undangan:cloud-updated'));
  }
}

export function formatFirebaseEnvSnippet(cfg) {
  const clean = sanitizeConfig(cfg);
  if (!clean) return '';
  return [
    `VITE_FIREBASE_API_KEY=${clean.apiKey}`,
    `VITE_FIREBASE_PROJECT_ID=${clean.projectId}`,
    `VITE_FIREBASE_AUTH_DOMAIN=${clean.authDomain}`,
    clean.storageBucket ? `VITE_FIREBASE_STORAGE_BUCKET=${clean.storageBucket}` : '',
    clean.messagingSenderId
      ? `VITE_FIREBASE_MESSAGING_SENDER_ID=${clean.messagingSenderId}`
      : '',
    clean.appId ? `VITE_FIREBASE_APP_ID=${clean.appId}` : '',
    clean.measurementId ? `VITE_FIREBASE_MEASUREMENT_ID=${clean.measurementId}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}
