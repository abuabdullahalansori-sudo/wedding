import React from 'react';
import { ImageResponse } from '@vercel/og';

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
    const venue =
      fields.venueNameId?.stringValue || 'Kediaman Mempelai Wanita';
    return {
      dateLabel: formatEventFromIso(isoDate),
      venue: String(venue).slice(0, 60),
    };
  } catch {
    return fallback;
  }
}

export default async function handler(req) {
  const reqUrl = new URL(req.url);
  const rawTo = (reqUrl.searchParams.get('to') || '').trim();
  const guestName = (rawTo || 'Bapak/Ibu/Saudara/i').slice(0, 70);
  const origin = reqUrl.origin;
  const { dateLabel, venue } = await fetchLiveEventInfo();

  const h = React.createElement;
  const coupleImgUrl = `${origin}/assets/og-chibi-couple.png`;

  return new ImageResponse(
    h(
      'div',
      {
        style: {
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'linear-gradient(135deg, #FAF4EC 0%, #F5ECE1 55%, #EBE0D1 100%)',
          padding: '38px',
          fontFamily: 'Georgia, serif',
          position: 'relative',
        },
      },
      // Frame emas luar
      h('div', {
        style: {
          position: 'absolute',
          top: '18px',
          left: '18px',
          right: '18px',
          bottom: '18px',
          border: '2px solid #D2B892',
          borderRadius: '20px',
          display: 'flex',
        },
      }),
      // Panel kiri: Ilustrasi pasangan chibi putih gading
      h(
        'div',
        {
          style: {
            width: '440px',
            height: '510px',
            borderRadius: '24px',
            backgroundColor: '#FAF4EC',
            border: '2px solid #D8C4AE',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '18px',
            boxShadow: '0 16px 38px rgba(90, 74, 62, 0.14)',
            marginLeft: '14px',
          },
        },
        h('img', {
          src: coupleImgUrl,
          width: 390,
          height: 390,
          style: { objectFit: 'contain' },
        })
      ),
      // Panel kanan: Info Undangan & Nama Tamu
      h(
        'div',
        {
          style: {
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '0 36px 0 42px',
          },
        },
        h(
          'div',
          {
            style: {
              fontSize: '18px',
              letterSpacing: '6px',
              color: '#A68963',
              fontFamily: 'sans-serif',
              fontWeight: 600,
              marginBottom: '12px',
            },
          },
          'UNDANGAN PERNIKAHAN'
        ),
        h(
          'div',
          {
            style: {
              fontSize: '66px',
              color: '#594A40',
              fontWeight: 400,
              lineHeight: 1.08,
              marginBottom: '14px',
            },
          },
          'Shofia & Wildan'
        ),
        h(
          'div',
          {
            style: {
              width: '120px',
              height: '2px',
              backgroundColor: '#D2B892',
              marginBottom: '18px',
            },
          }
        ),
        h(
          'div',
          {
            style: {
              fontSize: '26px',
              color: '#635449',
              marginBottom: '6px',
            },
          },
          dateLabel
        ),
        h(
          'div',
          {
            style: {
              fontSize: '20px',
              color: '#847366',
              fontFamily: 'sans-serif',
              marginBottom: '34px',
            },
          },
          venue
        ),
        // Kartu Nama Tamu
        h(
          'div',
          {
            style: {
              width: '100%',
              maxWidth: '520px',
              padding: '20px 28px',
              borderRadius: '18px',
              backgroundColor: '#8C7A6B',
              border: '2px solid #D8BE94',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 12px 26px rgba(90, 74, 62, 0.22)',
            },
          },
          h(
            'div',
            {
              style: {
                fontSize: '16px',
                color: '#F3E6D3',
                fontFamily: 'sans-serif',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                marginBottom: '6px',
              },
            },
            'Kepada Yth.'
          ),
          h(
            'div',
            {
              style: {
                fontSize: guestName.length > 26 ? '30px' : '38px',
                color: '#FAF4EC',
                fontWeight: 700,
                lineHeight: 1.2,
              },
            },
            guestName
          )
        )
      )
    ),
    {
      width: 1200,
      height: 630,
      headers: {
        'Cache-Control': 'public, max-age=300, s-maxage=300',
      },
    }
  );
}
