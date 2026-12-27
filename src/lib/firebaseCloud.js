import { getActiveFirebaseConfig } from '../config/firebaseConfig';

/**
 * Klien ringan Cloud Firestore REST API v1 tanpa dependency npm tambahan.
 * Bekerja langsung di browser (HTTP/HTTPS) untuk sinkronisasi:
 * - settings/event
 * - rsvp_entries/{id}
 * - guestbook_wishes/{id}
 */
function getBaseEndpoint() {
  const cfg = getActiveFirebaseConfig();
  if (!cfg) return null;
  return {
    cfg,
    root: `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(
      cfg.projectId
    )}/databases/(default)/documents`,
    keyParam: `key=${encodeURIComponent(cfg.apiKey)}`,
  };
}

function toFirestoreValue(value) {
  if (value === null || value === undefined) return { nullValue: null };
  if (typeof value === 'boolean') return { booleanValue: value };
  if (typeof value === 'number') {
    return Number.isInteger(value)
      ? { integerValue: String(value) }
      : { doubleValue: value };
  }
  if (typeof value === 'string') return { stringValue: value };
  if (Array.isArray(value)) {
    return { arrayValue: { values: value.map(toFirestoreValue) } };
  }
  if (typeof value === 'object') {
    const fields = {};
    for (const [k, v] of Object.entries(value)) {
      if (v !== undefined) fields[k] = toFirestoreValue(v);
    }
    return { mapValue: { fields } };
  }
  return { stringValue: String(value) };
}

function fromFirestoreValue(val) {
  if (!val || typeof val !== 'object') return null;
  if ('stringValue' in val) return val.stringValue;
  if ('booleanValue' in val) return Boolean(val.booleanValue);
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return Number(val.doubleValue);
  if ('nullValue' in val) return null;
  if ('arrayValue' in val) {
    return Array.isArray(val.arrayValue?.values)
      ? val.arrayValue.values.map(fromFirestoreValue)
      : [];
  }
  if ('mapValue' in val) {
    const out = {};
    const fields = val.mapValue?.fields || {};
    for (const [k, v] of Object.entries(fields)) {
      out[k] = fromFirestoreValue(v);
    }
    return out;
  }
  return null;
}

function docToObject(doc) {
  if (!doc || !doc.fields) return null;
  const out = {};
  for (const [k, v] of Object.entries(doc.fields)) {
    out[k] = fromFirestoreValue(v);
  }
  return out;
}

function objectToFields(obj) {
  const fields = {};
  for (const [k, v] of Object.entries(obj || {})) {
    if (v !== undefined) fields[k] = toFirestoreValue(v);
  }
  return fields;
}

async function firestoreFetch(url, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });
  if (res.status === 404) return { notFound: true, data: null };
  const json = await res.json().catch(() => null);
  if (!res.ok) {
    const message =
      json?.error?.message || `Firestore error (${res.status})`;
    const err = new Error(message);
    err.status = res.status;
    throw err;
  }
  return { notFound: false, data: json };
}

export async function fetchCloudEventSettings() {
  const ep = getBaseEndpoint();
  if (!ep) return null;
  const { notFound, data } = await firestoreFetch(
    `${ep.root}/settings/event?${ep.keyParam}`
  );
  if (notFound || !data) return null;
  return docToObject(data);
}

export async function saveCloudEventSettings(settings, adminPinHash) {
  const ep = getBaseEndpoint();
  if (!ep) return null;
  const payload = {
    isoDate: String(settings.isoDate || ''),
    akadTime24: String(settings.akadTime24 || ''),
    receptionTime24: String(settings.receptionTime24 || ''),
    venueNameId: String(settings.venueNameId || '').slice(0, 120),
    venueNameAr: String(settings.venueNameAr || '').slice(0, 120),
    addressFull: String(settings.addressFull || '').slice(0, 300),
    mapUrl: String(settings.mapUrl || '').slice(0, 500),
    adminPinHash: String(adminPinHash || ''),
    updatedAt: String(settings.updatedAt || new Date().toISOString()),
  };
  const { data } = await firestoreFetch(
    `${ep.root}/settings/event?${ep.keyParam}`,
    {
      method: 'PATCH',
      body: JSON.stringify({ fields: objectToFields(payload) }),
    }
  );
  return docToObject(data);
}

export async function fetchCloudRsvpEntries() {
  const ep = getBaseEndpoint();
  if (!ep) return null;
  const { notFound, data } = await firestoreFetch(
    `${ep.root}/rsvp_entries?pageSize=300&${ep.keyParam}`
  );
  if (notFound || !data) return [];
  const docs = Array.isArray(data.documents) ? data.documents : [];
  return docs
    .map(docToObject)
    .filter((x) => x && x.id && x.name && (x.status === 'hadir' || x.status === 'tidak_hadir'))
    .sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')));
}

export async function upsertCloudRsvpEntry(entry) {
  const ep = getBaseEndpoint();
  if (!ep || !entry?.id) return null;
  const payload = {
    id: String(entry.id).slice(0, 100),
    name: String(entry.name || '').slice(0, 80),
    initials: String(entry.initials || '?').slice(0, 4),
    status: entry.status === 'tidak_hadir' ? 'tidak_hadir' : 'hadir',
    updatedAt: String(entry.updatedAt || new Date().toISOString()),
  };
  if (typeof entry.isSample === 'boolean') payload.isSample = entry.isSample;
  const { data } = await firestoreFetch(
    `${ep.root}/rsvp_entries/${encodeURIComponent(payload.id)}?${ep.keyParam}`,
    {
      method: 'PATCH',
      body: JSON.stringify({ fields: objectToFields(payload) }),
    }
  );
  return docToObject(data);
}

export async function deleteCloudRsvpEntry(entryId) {
  const ep = getBaseEndpoint();
  if (!ep || !entryId) return;
  await firestoreFetch(
    `${ep.root}/rsvp_entries/${encodeURIComponent(entryId)}?${ep.keyParam}`,
    { method: 'DELETE' }
  );
}

export async function fetchCloudWishes() {
  const ep = getBaseEndpoint();
  if (!ep) return null;
  const { notFound, data } = await firestoreFetch(
    `${ep.root}/guestbook_wishes?pageSize=300&${ep.keyParam}`
  );
  if (notFound || !data) return [];
  const docs = Array.isArray(data.documents) ? data.documents : [];
  return docs
    .map(docToObject)
    .filter((x) => x && x.id && x.name && x.message)
    .map((w) => ({
      ...w,
      reactions: w && typeof w.reactions === 'object' && w.reactions !== null ? w.reactions : {},
    }))
    .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
}

export async function upsertCloudWish(wish) {
  const ep = getBaseEndpoint();
  if (!ep || !wish?.id) return null;
  const payload = {
    id: String(wish.id).slice(0, 100),
    name: String(wish.name || '').slice(0, 80),
    initial: String(wish.initial || '?').slice(0, 4),
    avatarTone: wish.avatarTone === 'gold' ? 'gold' : 'emerald',
    message: String(wish.message || '').slice(0, 300),
    reactions: wish.reactions && typeof wish.reactions === 'object' ? wish.reactions : {},
    createdAt: String(wish.createdAt || new Date().toISOString()),
  };
  if (wish.ownerHash) payload.ownerHash = String(wish.ownerHash).slice(0, 128);
  if (typeof wish.isSample === 'boolean') payload.isSample = wish.isSample;
  const { data } = await firestoreFetch(
    `${ep.root}/guestbook_wishes/${encodeURIComponent(payload.id)}?${ep.keyParam}`,
    {
      method: 'PATCH',
      body: JSON.stringify({ fields: objectToFields(payload) }),
    }
  );
  return docToObject(data);
}

export async function patchCloudWishReactions(wishId, reactions) {
  const ep = getBaseEndpoint();
  if (!ep || !wishId) return null;
  const cleanReactions =
    reactions && typeof reactions === 'object' ? reactions : {};
  const { data } = await firestoreFetch(
    `${ep.root}/guestbook_wishes/${encodeURIComponent(
      wishId
    )}?updateMask.fieldPaths=reactions&${ep.keyParam}`,
    {
      method: 'PATCH',
      body: JSON.stringify({
        fields: { reactions: toFirestoreValue(cleanReactions) },
      }),
    }
  );
  return docToObject(data);
}

export async function deleteCloudWish(wishId) {
  const ep = getBaseEndpoint();
  if (!ep || !wishId) return;
  await firestoreFetch(
    `${ep.root}/guestbook_wishes/${encodeURIComponent(wishId)}?${ep.keyParam}`,
    { method: 'DELETE' }
  );
}

/**
 * Menguji koneksi Firestore sekaligus mengunggah pengaturan, RSVP, dan ucapan lokal
 * apabila dokumen cloud masih kosong.
 */
export async function testAndPushInitialCloudSync({
  settings,
  adminPinHash,
  rsvpEntries = [],
  wishes = [],
}) {
  const existingSettings = await fetchCloudEventSettings();
  if (!existingSettings) {
    await saveCloudEventSettings(settings, adminPinHash);
  }
  const existingRsvps = await fetchCloudRsvpEntries();
  if (existingRsvps.length === 0 && rsvpEntries.length > 0) {
    await Promise.all(rsvpEntries.map((item) => upsertCloudRsvpEntry(item)));
  }
  const existingWishes = await fetchCloudWishes();
  if (existingWishes.length === 0 && wishes.length > 0) {
    await Promise.all(wishes.map((item) => upsertCloudWish(item)));
  }
  return {
    settings: existingSettings || settings,
    rsvpCount: existingRsvps.length || rsvpEntries.length,
    wishCount: existingWishes.length || wishes.length,
    seeded: !existingSettings,
  };
}
