import React from 'react';
import { motion } from 'motion/react';
import { useWeddingConfig } from '../lib/weddingSettings';
import { RevealBlock } from './motion/RevealBlock';
import { RollingCountdown } from './motion/RollingCountdown';
import {
  GoldSprig,
  IvoryCornerStar,
  IvorySectionRule,
  VenueHouseIcon,
  WeddingRingsIcon,
} from './Ornaments';
import { RsvpEnvelopeSection } from './RsvpEnvelopeSection';

/**
 * Layar 02 / Ayat QS. Ar-Rum, Sambutan, Save the Date (Full Arab + Indonesia),
 * Hitung Mundur Rolling Counter, & Tombol Simpan ke Kalender.
 * Panel bawah: RSVP / Amplop interaktif.
 */
export function BigDaySection({ initialGuestName = '', onOpenLocation }) {
  const WEDDING_CONFIG = useWeddingConfig();
  const { verse, greeting, events } = WEDDING_CONFIG;
  const { scheduleAr } = events;

  const openUnifiedMap = () =>
    onOpenLocation?.({
      eyebrow: scheduleAr.addressLabel,
      heading: scheduleAr.modalHeading,
      venue: scheduleAr.venueName,
      address: scheduleAr.mapAddress,
      mapUrl: scheduleAr.mapUrl,
    });

  return (
    <article className="bigday-card" aria-label="موعد ومكان حفل الزفاف والرد على الدعوة">
      <div className="bigday-champagne-border" aria-hidden="true" />

      {/* Panel Atas: Warm Cream — Ayat, Sambutan & Save the Date */}
      <div className="bigday-ivory">
        <div className="bigday-paper-grain" aria-hidden="true" />
        <IvoryCornerStar position="tl" />
        <IvoryCornerStar position="tr" />

        {/* Kartu Ayat QS. Ar-Rum : 21 */}
        <RevealBlock as="section" className="verse-card" aria-label="QS. Ar-Rum ayat 21" hover="glow">
          <p className="verse-label-ar" lang="ar" dir="rtl">
            {verse.labelAr}
          </p>
          <p className="verse-text">{verse.text}</p>
          <p className="verse-source">{verse.source}</p>
        </RevealBlock>

        {/* Sambutan Undangan */}
        <RevealBlock as="section" className="greeting-block" aria-label="Sambutan Undangan" hover="none">
          <p className="greeting-basmalah" lang="ar" dir="rtl">
            {greeting.basmalah}
          </p>
          <p className="greeting-text">{greeting.text}</p>
        </RevealBlock>

        <IvorySectionRule />

        <div className="save-date-ar" dir="rtl" lang="ar">
          <header className="save-date-ar-header">
            <RevealBlock as="h2" className="save-date-ar-title" hover="none">
              {scheduleAr.saveDateTitle}
            </RevealBlock>
            <p className="ar-sub-id ar-sub-id--caps" dir="ltr" lang="id">
              {scheduleAr.saveDateSubId}
            </p>
            <RevealBlock className="bigday-sprig" delay={0.1} hover="none">
              <GoldSprig />
            </RevealBlock>
          </header>

          <RevealBlock className="save-date-ar-icon-wrap" delay={0.14} hover="glow">
            <WeddingRingsIcon className="save-date-ar-rings" />
          </RevealBlock>

          <RevealBlock as="p" className="save-date-ar-subtitle" delay={0.18} hover="none">
            {scheduleAr.ceremonySubtitle}
          </RevealBlock>

          {/* 3-Kolom Tanggal: يناير | ٠٥ | ٢٠٢٧ */}
          <RevealBlock className="ar-date-grid" delay={0.22} hover="none">
            <span className="ar-date-side">{scheduleAr.month}</span>
            <span className="ar-date-day">{scheduleAr.day}</span>
            <span className="ar-date-side">{scheduleAr.year}</span>
          </RevealBlock>
          <p className="ar-sub-id ar-sub-id--date" dir="ltr" lang="id">
            {scheduleAr.dateSubId}
          </p>

          {/* Hitung Mundur Langsung + Simpan ke Kalender */}
          <RevealBlock delay={0.24} hover="none" className="countdown-reveal-wrap">
            <RollingCountdown />
          </RevealBlock>

          {/* 2-Kolom Jadwal: عقد الزواج | استقبال */}
          <RevealBlock className="ar-times-grid" delay={0.26} hover="none">
            <div className="ar-time-col">
              <h3 className="ar-time-title">{scheduleAr.akadTitle}</h3>
              <p className="ar-time-value">{scheduleAr.akadTime}</p>
              <p className="ar-sub-id" dir="ltr" lang="id">{scheduleAr.akadSubId}</p>
            </div>
            <div className="ar-time-col">
              <h3 className="ar-time-title">{scheduleAr.receptionTitle}</h3>
              <p className="ar-time-value">{scheduleAr.receptionTime}</p>
              <p className="ar-sub-id" dir="ltr" lang="id">{scheduleAr.receptionSubId}</p>
            </div>
          </RevealBlock>

          {/* Alamat Tunggal + Tombol Lokasi */}
          <RevealBlock className="ar-address-block" delay={0.3} hover="none">
            <VenueHouseIcon className="save-date-ar-house" />
            <p className="ar-address-label">{scheduleAr.addressLabel}</p>
            <p className="ar-address-venue">{scheduleAr.venueName}</p>
            <p className="ar-sub-id ar-sub-id--venue" dir="ltr" lang="id">
              {scheduleAr.venueSubId}
            </p>
            {scheduleAr.addressDetail && (
              <p className="ar-sub-id ar-sub-id--address" dir="ltr" lang="id">
                {scheduleAr.addressDetail}
              </p>
            )}
            <motion.button
              type="button"
              className="view-location-btn view-location-btn--ar"
              onClick={openUnifiedMap}
              whileHover={{
                y: -2,
                boxShadow: '0 10px 22px -6px rgba(204, 174, 120, 0.55)',
              }}
              whileTap={{ scale: 0.97 }}
            >
              <span>{scheduleAr.locationCta}</span>
              <span className="btn-bilingual-sep" aria-hidden="true">·</span>
              <span className="btn-bilingual-id" dir="ltr" lang="id">
                {scheduleAr.locationCtaId}
              </span>
            </motion.button>
          </RevealBlock>
        </div>
      </div>

      {/* Garis pemisah panel cream -> RSVP */}
      <div className="bigday-split-rule" aria-hidden="true" />

      {/* Panel Bawah: RSVP / Amplop Interaktif */}
      <RsvpEnvelopeSection
        initialGuestName={initialGuestName}
        onOpenLocation={onOpenLocation}
      />
    </article>
  );
}
