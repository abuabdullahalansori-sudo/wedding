export const config = {
  runtime: 'edge',
};

const FIREBASE_PROJECT_ID =
  process.env.FIREBASE_PROJECT_ID || process.env.VITE_FIREBASE_PROJECT_ID || '';
const FIREBASE_API_KEY =
  process.env.FIREBASE_API_KEY || process.env.VITE_FIREBASE_API_KEY || '';

const MONTHS_ID = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];
const DAYS_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatEventFromIso(isoDate) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoDate || '').trim());
  if (!m) return 'Selasa, 5 Januari 2027';
  const y = Number(m[1]);
  const mo = Math.min(12, Math.max(1, Number(m[2])));
  const d = Math.min(31, Math.max(1, Number(m[3])));
  const dt = new Date(Date.UTC(y, mo - 1, d));
  return `${DAYS_ID[dt.getUTCDay()]}, ${d} ${MONTHS_ID[mo - 1]} ${y}`;
}

async function fetchLiveEventInfo() {
  const fallback = {
    dateLabel: 'Selasa, 5 Januari 2027',
    venue: 'Kediaman Mempelai Wanita',
  };
  if (!FIREBASE_PROJECT_ID || !FIREBASE_API_KEY) {
    return fallback;
  }
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 1500);
    const url = `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT_ID}/databases/(default)/documents/settings/event?key=${FIREBASE_API_KEY}`;
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timeout);
    if (!res.ok) return fallback;
    const data = await res.json();
    const fields = data?.fields || {};
    const isoDate = fields.isoDate?.stringValue || '2027-01-05';
    const venue = fields.venueNameId?.stringValue || 'Kediaman Mempelai Wanita';
    return {
      dateLabel: formatEventFromIso(isoDate),
      venue: String(venue).slice(0, 80),
    };
  } catch {
    return fallback;
  }
}

export default async function handler(req) {
  const reqUrl = new URL(req.url);
  const rawTo = (reqUrl.searchParams.get('to') || '').trim();
  const guestName = rawTo.slice(0, 70);
  const origin = reqUrl.origin;

  const targetUrl = guestName
    ? `${origin}/?to=${encodeURIComponent(guestName)}`
    : `${origin}/`;

  const ua = req.headers.get('user-agent') || '';
  const isCrawler =
    /(WhatsApp|TelegramBot|facebookexternalhit|Facebot|Twitterbot|Slackbot|Discordbot|LinkedInBot|Line)/i.test(
      ua
    );

  // Tamu asli langsung diarahkan cepat ke undangan utama
  if (!isCrawler) {
    return Response.redirect(targetUrl, 302);
  }

  const { dateLabel, venue } = await fetchLiveEventInfo();

  const title = guestName
    ? `Undangan Pernikahan Shofia & Wildan — Kepada Yth. ${guestName}`
    : 'Undangan Pernikahan Shofia & Wildan';

  const description = `${dateLabel} · ${venue}. Dengan penuh syukur kami mengundang Anda untuk hadir dan memberikan doa restu.`;
  const ogImageUrl = guestName
    ? `${origin}/api/og?to=${encodeURIComponent(guestName)}`
    : `${origin}/api/og`;

  const html = `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${escapeHtml(targetUrl)}" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:image" content="${escapeHtml(ogImageUrl)}" />
  <meta property="og:image:type" content="image/png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />
  <meta http-equiv="refresh" content="0;url=${escapeHtml(targetUrl)}" />
</head>
<body>
  <p>Membuka undangan untuk ${escapeHtml(guestName || 'Tamu Undangan')}… <a href="${escapeHtml(targetUrl)}">Klik di sini</a>.</p>
</body>
</html>`;

  return new Response(html, {
    status: 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=120, s-maxage=120',
    },
  });
}
