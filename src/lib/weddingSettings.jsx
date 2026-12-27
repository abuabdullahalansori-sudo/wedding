import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { WEDDING_CONFIG } from '../config/weddingConfig';
import { isFirebaseConfigured } from '../config/firebaseConfig';
import {
  EVENT_SETTINGS_STORAGE_KEY,
  getEventSettings,
  syncAllFromCloud,
} from './storage';

const MONTHS_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

const MONTHS_AR = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
];

const DAYS_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const DAYS_AR = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

const ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

function toArabicDigits(value) {
  return String(value).replace(/\d/g, (d) => ARABIC_DIGITS[Number(d)]);
}

function parseLocalIsoDate(isoDate) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoDate || '').trim());
  if (!m) return { y: 2027, mo: 1, d: 5 };
  const y = Number(m[1]);
  const mo = Math.min(12, Math.max(1, Number(m[2])));
  const d = Math.min(31, Math.max(1, Number(m[3])));
  return { y, mo, d };
}

function parseTime24(time24, fallback = '06:00') {
  const m = /^(\d{1,2}):(\d{2})$/.exec(String(time24 || '').trim());
  if (!m) return fallback;
  const hh = String(Math.min(23, Math.max(0, Number(m[1])))).padStart(2, '0');
  const mm = String(Math.min(59, Math.max(0, Number(m[2])))).padStart(2, '0');
  return `${hh}:${mm}`;
}

function formatArabicTime(time24) {
  const clean = parseTime24(time24);
  const [hhNum, mmStr] = clean.split(':');
  const hour = Number(hhNum);
  const suffix = hour < 12 ? 'صباحاً' : 'مساءً';
  return `الساعة ${toArabicDigits(clean)} ${suffix}`;
}

function buildCalendarTimestamp(y, mo, d, time24, addHours = 0) {
  const clean = parseTime24(time24);
  const [hh, mm] = clean.split(':').map(Number);
  const dt = new Date(y, mo - 1, d, hh + addHours, mm, 0);
  const yy = dt.getFullYear();
  const m2 = String(dt.getMonth() + 1).padStart(2, '0');
  const d2 = String(dt.getDate()).padStart(2, '0');
  const h2 = String(dt.getHours()).padStart(2, '0');
  const mn2 = String(dt.getMinutes()).padStart(2, '0');
  return `${yy}${m2}${d2}T${h2}${mn2}00`;
}

/**
 * Menggabungkan WEDDING_CONFIG bawaan dengan pengaturan acara dinamis (tanggal, jam, lokasi).
 */
export function deriveWeddingConfig(baseConfig, settings) {
  const { y, mo, d } = parseLocalIsoDate(settings?.isoDate);
  const localDate = new Date(y, mo - 1, d);
  const dow = localDate.getDay();

  const dd = String(d).padStart(2, '0');
  const mm = String(mo).padStart(2, '0');

  const monthId = MONTHS_ID[mo - 1];
  const monthAr = MONTHS_AR[mo - 1];
  const dayId = DAYS_ID[dow];
  const dayAr = DAYS_AR[dow];

  const akadTime24 = parseTime24(settings?.akadTime24, '06:00');
  const receptionTime24 = parseTime24(settings?.receptionTime24, '11:00');

  const venueNameId = String(settings?.venueNameId || '').trim() || 'Kediaman Mempelai Wanita';
  const venueNameAr = String(settings?.venueNameAr || '').trim() || 'منزل العروس';
  const addressFull = String(settings?.addressFull || '').trim();
  const mapAddress = addressFull || venueNameId;
  const customMapUrl = String(settings?.mapUrl || '').trim();
  const mapUrl =
    customMapUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapAddress)}`;

  const dateDots = `${dd} · ${mm} · ${y}`;
  const dateLong = `${d} ${monthId} ${y}`;
  const eventIsoDate = `${y}-${mm}-${dd}T${akadTime24}:00+07:00`;

  const startCal = buildCalendarTimestamp(y, mo, d, akadTime24, 0);
  const endCal = buildCalendarTimestamp(y, mo, d, receptionTime24, 4);
  const calendarUrl =
    `https://calendar.google.com/calendar/render?action=TEMPLATE` +
    `&text=${encodeURIComponent(`Pernikahan ${baseConfig.coupleShort}`)}` +
    `&dates=${startCal}/${endCal}` +
    `&ctz=Asia/Jakarta` +
    `&details=${encodeURIComponent(
      `Akad Nikah (${akadTime24} WIB) & Resepsi (${receptionTime24} WIB) Pernikahan ${baseConfig.coupleShort}`
    )}` +
    `&location=${encodeURIComponent(mapAddress)}`;

  const addressDetail =
    addressFull && addressFull.toLowerCase() !== venueNameId.toLowerCase()
      ? addressFull
      : '';

  return {
    ...baseConfig,
    dateDots,
    dateLong,
    dayName: dayId,
    dayNameAr: dayAr,
    eventIsoDate,
    calendarUrl,
    events: {
      ...baseConfig.events,
      scheduleAr: {
        ...baseConfig.events.scheduleAr,
        month: monthAr,
        day: toArabicDigits(dd),
        year: toArabicDigits(y),
        dateSubId: `${dayId}, ${dateLong}`,
        akadTime: formatArabicTime(akadTime24),
        akadSubId: `Akad Nikah · ${akadTime24} WIB`,
        receptionTime: formatArabicTime(receptionTime24),
        receptionSubId: `Resepsi · ${receptionTime24} WIB`,
        venueName: venueNameAr,
        venueSubId: venueNameId,
        addressDetail,
        mapAddress,
        mapUrl,
      },
      ceremony: {
        ...baseConfig.events.ceremony,
        time: `${akadTime24} WIB`,
        venue: venueNameId,
        address: mapAddress,
        mapUrl,
      },
      reception: {
        ...baseConfig.events.reception,
        time: `${receptionTime24} WIB`,
        venue: venueNameId,
        address: mapAddress,
        mapUrl,
      },
    },
  };
}

const WeddingSettingsContext = createContext({
  settings: null,
  config: WEDDING_CONFIG,
  cloudActive: false,
});

export function WeddingSettingsProvider({ children }) {
  const [settings, setSettings] = useState(() => getEventSettings());
  const [cloudActive, setCloudActive] = useState(() => isFirebaseConfigured());

  useEffect(() => {
    const syncLocal = () => {
      setSettings(getEventSettings());
      setCloudActive(isFirebaseConfigured());
    };
    const handleStorage = (e) => {
      if (e.key === EVENT_SETTINGS_STORAGE_KEY) syncLocal();
    };
    const runCloudSync = () => {
      if (isFirebaseConfigured()) {
        syncAllFromCloud().catch(() => {
          // fallback diam ke cache lokal saat offline
        });
      }
    };

    const handleCloudUpdated = () => {
      syncLocal();
      runCloudSync();
    };

    window.addEventListener('undangan:settings-updated', syncLocal);
    window.addEventListener('undangan:cloud-updated', handleCloudUpdated);
    window.addEventListener('storage', handleStorage);
    window.addEventListener('focus', runCloudSync);

    runCloudSync();
    const interval = window.setInterval(runCloudSync, 25000);

    return () => {
      window.removeEventListener('undangan:settings-updated', syncLocal);
      window.removeEventListener('undangan:cloud-updated', handleCloudUpdated);
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('focus', runCloudSync);
      window.clearInterval(interval);
    };
  }, []);

  const config = useMemo(
    () => deriveWeddingConfig(WEDDING_CONFIG, settings),
    [settings]
  );

  const value = useMemo(
    () => ({ settings, config, cloudActive }),
    [settings, config, cloudActive]
  );

  return (
    <WeddingSettingsContext.Provider value={value}>
      {children}
    </WeddingSettingsContext.Provider>
  );
}

export function useWeddingConfig() {
  return useContext(WeddingSettingsContext).config;
}

export function useWeddingSettings() {
  return useContext(WeddingSettingsContext);
}
