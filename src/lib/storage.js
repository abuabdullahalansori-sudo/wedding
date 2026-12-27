import { isFirebaseConfigured } from '../config/firebaseConfig';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import {
  deleteCloudRsvpEntry,
  deleteCloudWish,
  fetchCloudEventSettings,
  fetchCloudRsvpEntries,
  fetchCloudWishes,
  patchCloudWishReactions,
  saveCloudEventSettings,
  upsertCloudRsvpEntry,
  upsertCloudWish,
} from './firebaseCloud';

/**
 * Unified storage service (localStorage + opsional Cloud Firestore REST sync)
 * untuk Pengaturan Acara, RSVP, Buku Tamu, dan sesi Admin.
 */
export const EVENT_SETTINGS_STORAGE_KEY = 'undangan_wildan_shofia_event_settings_v1';
export const RSVP_STORAGE_KEY = 'undangan_wildan_shofia_rsvp_v1';
export const MY_RSVP_KEY = 'undangan_wildan_shofia_my_rsvp_v1';
export const WISHES_STORAGE_KEY = 'undangan_wildan_shofia_wishes_v1';
export const MY_REACTIONS_KEY = 'undangan_wildan_shofia_my_reactions_v1';
export const MY_SENDER_SECRET_KEY = 'undangan_wildan_shofia_sender_secret_v1';
export const ADMIN_UNLOCK_KEY = 'undangan_wildan_shofia_admin_unlocked';

export const DEFAULT_EVENT_SETTINGS = {
  isoDate: '2027-01-05',
  akadTime24: '06:00',
  receptionTime24: '11:00',
  venueNameId: 'Kediaman Mempelai Wanita',
  venueNameAr: 'منزل العروس',
  addressFull: 'Kediaman Mempelai Wanita',
  mapUrl: '',
  updatedAt: '2026-12-27T00:00:00.000Z',
};

// Pure-JS SHA-256 (FIPS 180-4) — berjalan sinkron di HTTP LAN maupun HTTPS
// tanpa ketergantungan pada crypto.subtle (yang diblokir di non-HTTPS mobile).
const SHA256_K = [
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
];

function rotr(value, bits) {
  return (value >>> bits) | (value << (32 - bits));
}

function sha256Hex(input) {
  const bytes =
    typeof TextEncoder !== 'undefined'
      ? Array.from(new TextEncoder().encode(String(input)))
      : Array.from(unescape(encodeURIComponent(String(input))), (c) => c.charCodeAt(0));

  const bitLen = bytes.length * 8;
  bytes.push(0x80);
  while ((bytes.length % 64) !== 56) bytes.push(0);

  const highBits = Math.floor(bitLen / 0x100000000);
  const lowBits = bitLen >>> 0;
  bytes.push(
    (highBits >>> 24) & 0xff, (highBits >>> 16) & 0xff, (highBits >>> 8) & 0xff, highBits & 0xff,
    (lowBits >>> 24) & 0xff, (lowBits >>> 16) & 0xff, (lowBits >>> 8) & 0xff, lowBits & 0xff
  );

  let h0 = 0x6a09e667;
  let h1 = 0xbb67ae85;
  let h2 = 0x3c6ef372;
  let h3 = 0xa54ff53a;
  let h4 = 0x510e527f;
  let h5 = 0x9b05688c;
  let h6 = 0x1f83d9ab;
  let h7 = 0x5be0cd19;

  const w = new Array(64);
  for (let i = 0; i < bytes.length; i += 64) {
    for (let t = 0; t < 16; t++) {
      const j = i + t * 4;
      w[t] = ((bytes[j] << 24) | (bytes[j + 1] << 16) | (bytes[j + 2] << 8) | bytes[j + 3]) >>> 0;
    }
    for (let t = 16; t < 64; t++) {
      const s0 = rotr(w[t - 15], 7) ^ rotr(w[t - 15], 18) ^ (w[t - 15] >>> 3);
      const s1 = rotr(w[t - 2], 17) ^ rotr(w[t - 2], 19) ^ (w[t - 2] >>> 10);
      w[t] = (w[t - 16] + s0 + w[t - 7] + s1) >>> 0;
    }

    let a = h0;
    let b = h1;
    let c = h2;
    let d = h3;
    let e = h4;
    let f = h5;
    let g = h6;
    let h = h7;

    for (let t = 0; t < 64; t++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + SHA256_K[t] + w[t]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0;
    h5 = (h5 + f) >>> 0;
    h6 = (h6 + g) >>> 0;
    h7 = (h7 + h) >>> 0;
  }

  return [h0, h1, h2, h3, h4, h5, h6, h7]
    .map((val) => val.toString(16).padStart(8, '0'))
    .join('');
}

let inMemorySenderSecret = null;

function generateSenderSecretHex() {
  const bytes = new Uint8Array(24);
  if (typeof window !== 'undefined' && window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i++) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
}

export function getOrCreateSenderSecret() {
  if (typeof window === 'undefined') {
    if (!inMemorySenderSecret) inMemorySenderSecret = generateSenderSecretHex();
    return inMemorySenderSecret;
  }
  try {
    const existing = window.localStorage.getItem(MY_SENDER_SECRET_KEY);
    if (existing && /^[0-9a-f]{48}$/i.test(existing)) {
      return existing;
    }
    const created = generateSenderSecretHex();
    window.localStorage.setItem(MY_SENDER_SECRET_KEY, created);
    return created;
  } catch {
    if (!inMemorySenderSecret) inMemorySenderSecret = generateSenderSecretHex();
    return inMemorySenderSecret;
  }
}

function computeOwnerHash(wishId, secret) {
  return `v1:${sha256Hex(`${wishId}:${secret}`)}`;
}

export function computeAdminPinHash(pin = WEDDING_CONFIG.admin.pin) {
  return sha256Hex(`undangan-admin-v1:${String(pin).trim()}`);
}

export function getEventSettings() {
  if (typeof window === 'undefined') return { ...DEFAULT_EVENT_SETTINGS };
  try {
    const raw = window.localStorage.getItem(EVENT_SETTINGS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_EVENT_SETTINGS };
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return { ...DEFAULT_EVENT_SETTINGS };
    return {
      ...DEFAULT_EVENT_SETTINGS,
      isoDate: String(parsed.isoDate || DEFAULT_EVENT_SETTINGS.isoDate),
      akadTime24: String(parsed.akadTime24 || DEFAULT_EVENT_SETTINGS.akadTime24),
      receptionTime24: String(parsed.receptionTime24 || DEFAULT_EVENT_SETTINGS.receptionTime24),
      venueNameId: String(parsed.venueNameId || DEFAULT_EVENT_SETTINGS.venueNameId),
      venueNameAr: String(parsed.venueNameAr || DEFAULT_EVENT_SETTINGS.venueNameAr),
      addressFull:
        parsed.addressFull !== undefined
          ? String(parsed.addressFull)
          : DEFAULT_EVENT_SETTINGS.addressFull,
      mapUrl: parsed.mapUrl !== undefined ? String(parsed.mapUrl) : '',
      updatedAt: String(parsed.updatedAt || DEFAULT_EVENT_SETTINGS.updatedAt),
    };
  } catch {
    return { ...DEFAULT_EVENT_SETTINGS };
  }
}

export function saveEventSettings(nextSettings) {
  if (!isAdminSessionUnlocked()) {
    throw new Error('Akses ditolak. Khusus Admin.');
  }
  const isoDate = String(nextSettings?.isoDate || '').trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    throw new Error('Format tanggal tidak valid.');
  }
  const akadTime24 = String(nextSettings?.akadTime24 || '').trim();
  const receptionTime24 = String(nextSettings?.receptionTime24 || '').trim();
  if (!/^\d{2}:\d{2}$/.test(akadTime24) || !/^\d{2}:\d{2}$/.test(receptionTime24)) {
    throw new Error('Format jam tidak valid (gunakan HH:mm).');
  }
  const venueNameId = String(nextSettings?.venueNameId || '').trim().slice(0, 120);
  const venueNameAr = String(nextSettings?.venueNameAr || '').trim().slice(0, 120);
  if (!venueNameId || !venueNameAr) {
    throw new Error('Nama tempat (Indonesia & Arab) wajib diisi.');
  }
  const addressFull = String(nextSettings?.addressFull || '').trim().slice(0, 300);
  const mapUrl = String(nextSettings?.mapUrl || '').trim().slice(0, 500);
  if (mapUrl && !/^https?:\/\//i.test(mapUrl)) {
    throw new Error('Link Google Maps harus diawali https:// atau http://');
  }

  const saved = {
    isoDate,
    akadTime24,
    receptionTime24,
    venueNameId,
    venueNameAr,
    addressFull,
    mapUrl,
    updatedAt: new Date().toISOString(),
  };

  if (typeof window !== 'undefined') {
    window.localStorage.setItem(EVENT_SETTINGS_STORAGE_KEY, JSON.stringify(saved));
    window.dispatchEvent(new CustomEvent('undangan:settings-updated', { detail: saved }));
  }

  const cloudPromise = isFirebaseConfigured()
    ? saveCloudEventSettings(saved, computeAdminPinHash(WEDDING_CONFIG.admin.pin))
    : Promise.resolve(null);

  return { saved, cloudPromise };
}

export function resetEventSettings() {
  return saveEventSettings(DEFAULT_EVENT_SETTINGS);
}

let cloudSyncInFlight = false;

export async function syncAllFromCloud() {
  if (!isFirebaseConfigured() || cloudSyncInFlight || typeof window === 'undefined') {
    return false;
  }
  cloudSyncInFlight = true;
  let updated = false;
  try {
    const [cloudSettings, cloudRsvps, cloudWishes] = await Promise.all([
      fetchCloudEventSettings().catch(() => null),
      fetchCloudRsvpEntries().catch(() => null),
      fetchCloudWishes().catch(() => null),
    ]);

    if (cloudSettings && cloudSettings.isoDate) {
      const normalized = {
        ...DEFAULT_EVENT_SETTINGS,
        isoDate: String(cloudSettings.isoDate || DEFAULT_EVENT_SETTINGS.isoDate),
        akadTime24: String(cloudSettings.akadTime24 || DEFAULT_EVENT_SETTINGS.akadTime24),
        receptionTime24: String(cloudSettings.receptionTime24 || DEFAULT_EVENT_SETTINGS.receptionTime24),
        venueNameId: String(cloudSettings.venueNameId || DEFAULT_EVENT_SETTINGS.venueNameId),
        venueNameAr: String(cloudSettings.venueNameAr || DEFAULT_EVENT_SETTINGS.venueNameAr),
        addressFull: String(cloudSettings.addressFull || ''),
        mapUrl: String(cloudSettings.mapUrl || ''),
        updatedAt: String(cloudSettings.updatedAt || ''),
      };
      const prevRaw = window.localStorage.getItem(EVENT_SETTINGS_STORAGE_KEY);
      const nextRaw = JSON.stringify(normalized);
      if (prevRaw !== nextRaw) {
        window.localStorage.setItem(EVENT_SETTINGS_STORAGE_KEY, nextRaw);
        window.dispatchEvent(new CustomEvent('undangan:settings-updated', { detail: normalized }));
        updated = true;
      }
    }

    if (Array.isArray(cloudRsvps) && cloudRsvps.length > 0) {
      const prevRaw = window.localStorage.getItem(RSVP_STORAGE_KEY);
      const nextRaw = JSON.stringify(cloudRsvps);
      if (prevRaw !== nextRaw) {
        window.localStorage.setItem(RSVP_STORAGE_KEY, nextRaw);
        window.dispatchEvent(new CustomEvent('undangan:rsvp-updated'));
        updated = true;
      }
    }

    if (Array.isArray(cloudWishes)) {
      const prevRaw = window.localStorage.getItem(WISHES_STORAGE_KEY);
      const nextRaw = JSON.stringify(cloudWishes);
      if (prevRaw !== nextRaw) {
        window.localStorage.setItem(WISHES_STORAGE_KEY, nextRaw);
        window.dispatchEvent(new CustomEvent('undangan:wishes-updated'));
        updated = true;
      }
    }
  } finally {
    cloudSyncInFlight = false;
  }
  return updated;
}

export function isWishOwnedByCurrentSender(wish) {
  if (!wish || !wish.id || !wish.ownerHash) return false;
  return wish.ownerHash === computeOwnerHash(wish.id, getOrCreateSenderSecret());
}

const SAMPLE_WISHES = [
  {
    id: 'wish-sample-1',
    name: 'Aisyah',
    initial: 'A',
    avatarTone: 'emerald',
    message: 'Semoga rumah tangga kalian selalu dipenuhi cinta dan berkah Allah.',
    reactions: { 'noto:doa': 2, 'svg:hati': 1 },
    createdAt: '2026-12-24T09:00:00.000Z',
    isSample: true,
  },
  {
    id: 'wish-sample-2',
    name: 'Rizky',
    initial: 'R',
    avatarTone: 'gold',
    message: 'Selamat, Shofia dan Wildan! Semoga selalu bahagia bersama.',
    reactions: { 'noto:pesta': 2, 'svg:cincin': 1 },
    createdAt: '2026-12-24T10:30:00.000Z',
    isSample: true,
  },
];

const SAMPLE_RSVP_ENTRIES = [
  { id: 'sample-1', name: 'Aisyah Putri', initials: 'AP', status: 'hadir', updatedAt: '2026-12-20T08:10:00.000Z', isSample: true },
  { id: 'sample-2', name: 'Rizky Pratama', initials: 'RP', status: 'hadir', updatedAt: '2026-12-20T09:20:00.000Z', isSample: true },
  { id: 'sample-3', name: 'Nadia Safira', initials: 'NS', status: 'hadir', updatedAt: '2026-12-21T10:15:00.000Z', isSample: true },
  { id: 'sample-4', name: 'Fajar Ramadhan', initials: 'FR', status: 'hadir', updatedAt: '2026-12-21T13:40:00.000Z', isSample: true },
  { id: 'sample-5', name: 'Dinda Amalia', initials: 'DA', status: 'tidak_hadir', updatedAt: '2026-12-22T07:05:00.000Z', isSample: true },
  { id: 'sample-6', name: 'Arif Hidayat', initials: 'AH', status: 'tidak_hadir', updatedAt: '2026-12-22T15:30:00.000Z', isSample: true },
];

export function getInitials(name) {
  const parts = String(name ?? '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function getRsvpEntries() {
  if (typeof window === 'undefined') return SAMPLE_RSVP_ENTRIES;
  try {
    const raw = window.localStorage.getItem(RSVP_STORAGE_KEY);
    if (raw === null) {
      window.localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(SAMPLE_RSVP_ENTRIES));
      return [...SAMPLE_RSVP_ENTRIES];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [...SAMPLE_RSVP_ENTRIES];
  }
}

export function getMyLastRsvp() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(MY_RSVP_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.name === 'string' && (parsed.status === 'hadir' || parsed.status === 'tidak_hadir')) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveRsvpSubmission({ name, status }) {
  const cleanName = String(name ?? '').trim();
  if (!cleanName) {
    throw new Error('Mohon isi nama lengkap Anda terlebih dahulu.');
  }
  if (status !== 'hadir' && status !== 'tidak_hadir') {
    throw new Error('Status kehadiran tidak valid.');
  }

  const now = new Date().toISOString();
  const normalized = cleanName.toLowerCase();
  const entries = getRsvpEntries();

  const existingIndex = entries.findIndex(
    (item) => String(item.name ?? '').trim().toLowerCase() === normalized
  );

  const updatedRecord = {
    id: existingIndex >= 0 ? entries[existingIndex].id : `rsvp-${Date.now()}`,
    name: cleanName,
    initials: getInitials(cleanName),
    status,
    updatedAt: now,
    isSample: false,
  };

  let nextEntries;
  if (existingIndex >= 0) {
    nextEntries = [
      updatedRecord,
      ...entries.slice(0, existingIndex),
      ...entries.slice(existingIndex + 1),
    ];
  } else {
    nextEntries = [updatedRecord, ...entries];
  }

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(nextEntries));
      window.localStorage.setItem(
        MY_RSVP_KEY,
        JSON.stringify({ name: cleanName, status, updatedAt: now })
      );
      window.dispatchEvent(new CustomEvent('undangan:rsvp-updated', { detail: updatedRecord }));
    } catch {
      // Abaikan kegagalan quota agar UX tamu tetap berjalan
    }
  }

  if (isFirebaseConfigured()) {
    upsertCloudRsvpEntry(updatedRecord).catch(() => {});
  }

  return updatedRecord;
}

export function getWishes() {
  if (typeof window === 'undefined') return SAMPLE_WISHES;
  try {
    const raw = window.localStorage.getItem(WISHES_STORAGE_KEY);
    if (raw === null) {
      window.localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(SAMPLE_WISHES));
      return SAMPLE_WISHES.map((w) => ({ ...w, reactions: { ...(w.reactions || {}) } }));
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    let migrated = false;
    const next = parsed.map((w) => {
      let updated = {
        ...w,
        reactions: w && typeof w.reactions === 'object' && w.reactions !== null ? w.reactions : {},
      };
      if (
        updated.isSample &&
        updated.message === 'Selamat, Wildan dan Shofia! Semoga selalu bahagia bersama.'
      ) {
        updated = {
          ...updated,
          message: 'Selamat, Shofia dan Wildan! Semoga selalu bahagia bersama.',
        };
        migrated = true;
      }
      return updated;
    });
    if (migrated) {
      window.localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(next));
    }
    return next;
  } catch {
    return SAMPLE_WISHES.map((w) => ({ ...w, reactions: { ...(w.reactions || {}) } }));
  }
}

export function getMyWishReactions() {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(MY_REACTIONS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function toggleWishReaction(wishId, reactionKey) {
  const wishes = getWishes();
  const myReactions = getMyWishReactions();
  const currentKeys = Array.isArray(myReactions[wishId]) ? myReactions[wishId] : [];
  const alreadyReacted = currentKeys.includes(reactionKey);

  const nextWishes = wishes.map((wish) => {
    if (wish.id !== wishId) return wish;
    const nextReactions = { ...(wish.reactions || {}) };
    const prevCount = Number(nextReactions[reactionKey]) || 0;
    if (alreadyReacted) {
      const updated = prevCount - 1;
      if (updated <= 0) {
        delete nextReactions[reactionKey];
      } else {
        nextReactions[reactionKey] = updated;
      }
    } else {
      nextReactions[reactionKey] = prevCount + 1;
    }
    return { ...wish, reactions: nextReactions };
  });

  const nextMyReactions = { ...myReactions };
  if (alreadyReacted) {
    nextMyReactions[wishId] = currentKeys.filter((k) => k !== reactionKey);
  } else {
    nextMyReactions[wishId] = [...currentKeys, reactionKey];
  }

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(nextWishes));
      window.localStorage.setItem(MY_REACTIONS_KEY, JSON.stringify(nextMyReactions));
      window.dispatchEvent(new CustomEvent('undangan:wishes-updated'));
    } catch {
      // Abaikan kegagalan storage
    }
  }

  if (isFirebaseConfigured()) {
    const updatedWish = nextWishes.find((w) => w.id === wishId);
    if (updatedWish) {
      patchCloudWishReactions(wishId, updatedWish.reactions).catch(() => {});
    }
  }

  return { wishes: nextWishes, myReactions: nextMyReactions, added: !alreadyReacted };
}

export function saveWishSubmission({ name, message }) {
  const cleanName = String(name ?? '').trim();
  const cleanMessage = String(message ?? '').trim();

  if (!cleanName) {
    throw new Error('Mohon isi nama Anda terlebih dahulu.');
  }
  if (cleanName.length > 80) {
    throw new Error('Nama maksimal 80 karakter.');
  }
  if (!cleanMessage) {
    throw new Error('Mohon tuliskan ucapan & doa terlebih dahulu.');
  }
  if (cleanMessage.length > 300) {
    throw new Error('Ucapan maksimal 300 karakter.');
  }

  const current = getWishes();
  const topTone = current[0]?.avatarTone;
  const avatarTone = topTone === 'emerald' ? 'gold' : 'emerald';

  const wishId = `wish-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const ownerHash = computeOwnerHash(wishId, getOrCreateSenderSecret());

  const newWish = {
    id: wishId,
    name: cleanName,
    initial: cleanName[0].toUpperCase(),
    avatarTone,
    message: cleanMessage,
    reactions: {},
    ownerHash,
    createdAt: new Date().toISOString(),
    isSample: false,
  };

  const next = [newWish, ...current];

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new CustomEvent('undangan:wishes-updated', { detail: newWish }));
    } catch {
      // Abaikan kegagalan quota agar UX tamu tetap berjalan
    }
  }

  if (isFirebaseConfigured()) {
    upsertCloudWish(newWish).catch(() => {});
  }

  return newWish;
}

export function deleteWishSubmission(wishId) {
  const wishes = getWishes();
  const target = wishes.find((item) => item.id === wishId);
  if (!target) {
    throw new Error('Ucapan tidak ditemukan.');
  }
  if (!isWishOwnedByCurrentSender(target)) {
    throw new Error('Anda tidak memiliki izin untuk menghapus ucapan ini.');
  }

  const nextWishes = wishes.filter((item) => item.id !== wishId);

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(nextWishes));

      const myReactions = getMyWishReactions();
      if (myReactions[wishId]) {
        const nextMyReactions = { ...myReactions };
        delete nextMyReactions[wishId];
        window.localStorage.setItem(MY_REACTIONS_KEY, JSON.stringify(nextMyReactions));
      }

      window.dispatchEvent(
        new CustomEvent('undangan:wishes-updated', { detail: { deletedId: wishId } })
      );
    } catch {
      // Abaikan kegagalan storage
    }
  }

  if (isFirebaseConfigured()) {
    deleteCloudWish(wishId).catch(() => {});
  }

  return nextWishes;
}

export function clearAllWishes() {
  if (!isAdminSessionUnlocked()) {
    throw new Error('Akses ditolak. Khusus Admin.');
  }
  const previous = getWishes();
  if (typeof window !== 'undefined') {
    try {
      // Simpan '[]' (bukan removeItem) agar getWishes() tidak me-seed ulang data contoh
      window.localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify([]));
      window.localStorage.setItem(MY_REACTIONS_KEY, JSON.stringify({}));
      window.dispatchEvent(
        new CustomEvent('undangan:wishes-updated', { detail: { clearedAll: true } })
      );
    } catch {
      // Abaikan kegagalan storage
    }
  }
  if (isFirebaseConfigured() && previous.length > 0) {
    Promise.all(previous.map((w) => deleteCloudWish(w.id))).catch(() => {});
  }
  return [];
}

export function resetWishesToSample() {
  if (!isAdminSessionUnlocked()) {
    throw new Error('Akses ditolak. Khusus Admin.');
  }
  const previous = getWishes();
  const next = SAMPLE_WISHES.map((w) => ({
    ...w,
    reactions: { ...(w.reactions || {}) },
  }));
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(WISHES_STORAGE_KEY, JSON.stringify(next));
      window.localStorage.setItem(MY_REACTIONS_KEY, JSON.stringify({}));
      window.dispatchEvent(new CustomEvent('undangan:wishes-updated'));
    } catch {
      // Abaikan kegagalan storage
    }
  }
  if (isFirebaseConfigured()) {
    Promise.all([
      ...previous.map((w) => deleteCloudWish(w.id).catch(() => {})),
      ...next.map((w) => upsertCloudWish(w).catch(() => {})),
    ]).catch(() => {});
  }
  return next;
}

export function resetRsvpToSample() {
  if (typeof window === 'undefined') return [...SAMPLE_RSVP_ENTRIES];
  const previous = getRsvpEntries();
  const next = [...SAMPLE_RSVP_ENTRIES];
  try {
    window.localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent('undangan:rsvp-updated'));
  } catch {
    // Abaikan kegagalan storage
  }
  if (isFirebaseConfigured()) {
    Promise.all([
      ...previous.map((e) => deleteCloudRsvpEntry(e.id).catch(() => {})),
      ...next.map((e) => upsertCloudRsvpEntry(e).catch(() => {})),
    ]).catch(() => {});
  }
  return next;
}

export function clearSampleRsvpEntries() {
  if (typeof window === 'undefined') return [];
  const current = getRsvpEntries();
  const removed = current.filter((item) => item.isSample);
  const next = current.filter((item) => !item.isSample);
  try {
    window.localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent('undangan:rsvp-updated'));
  } catch {
    // Abaikan kegagalan storage
  }
  if (isFirebaseConfigured() && removed.length > 0) {
    Promise.all(removed.map((e) => deleteCloudRsvpEntry(e.id).catch(() => {}))).catch(() => {});
  }
  return next;
}

export function isAdminSessionUnlocked() {
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(ADMIN_UNLOCK_KEY) === '1';
  } catch {
    return false;
  }
}

export function setAdminSessionUnlocked(unlocked) {
  if (typeof window === 'undefined') return;
  try {
    if (unlocked) {
      window.sessionStorage.setItem(ADMIN_UNLOCK_KEY, '1');
    } else {
      window.sessionStorage.removeItem(ADMIN_UNLOCK_KEY);
    }
  } catch {
    // Abaikan kegagalan storage
  }
}
