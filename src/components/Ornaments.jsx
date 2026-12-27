import React from 'react';
import { FIGCRAFT_VECTORS } from '../data/figcraftVectors';

/**
 * Komponen Ornament / Gold sprig (76×26) dari Web Undangan.figcraft
 */
export function GoldSprig({ className = '' }) {
  const { goldSprigStem, goldSprigLeaves } = FIGCRAFT_VECTORS;
  return (
    <svg
      className={className}
      width="76"
      height="26"
      viewBox="0 0 76 26"
      fill="none"
      aria-hidden="true"
    >
      <path
        transform="translate(3, 5)"
        d={goldSprigStem.d}
        stroke="#A88A57"
        strokeWidth="0.85"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        transform="translate(20, 3)"
        d={goldSprigLeaves.fillD}
        fill="#D4BA8B"
        stroke="#A88A57"
        strokeWidth="0.63"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Komponen Heart / Outline (22×20) dari Web Undangan.figcraft
 */
export function HeartOutline({ className = '' }) {
  const { heartOutline } = FIGCRAFT_VECTORS;
  return (
    <svg
      className={className}
      width="22"
      height="20"
      viewBox={`0 0 ${heartOutline.width} ${heartOutline.height}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d={heartOutline.d}
        stroke="#9E7B4F"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

/**
 * Pemisah doa / Intan emas (286×12) — memiliki celah tengah 50px untuk HeartOutline
 */
export function PrayerDiamondDivider({ className = '' }) {
  const { prayerDiamondDivider } = FIGCRAFT_VECTORS;
  return (
    <svg
      className={className}
      width="286"
      height="12"
      viewBox={`0 0 ${prayerDiamondDivider.width} ${prayerDiamondDivider.height}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d={prayerDiamondDivider.d}
        stroke="#9E7B4F"
        strokeOpacity="0.85"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

/**
 * Ornamen Bintang / Sudut emas (95×95) untuk keempat sudut 01 / Cover
 */
export function CoverCornerStar({ position = 'tl' }) {
  const vectorMap = {
    tl: FIGCRAFT_VECTORS.coverCornerTL,
    tr: FIGCRAFT_VECTORS.coverCornerTR,
    bl: FIGCRAFT_VECTORS.coverCornerBL,
    br: FIGCRAFT_VECTORS.coverCornerBR,
  };
  const vec = vectorMap[position] || vectorMap.tl;
  return (
    <svg
      className={`cover-corner cover-corner--${position}`}
      width="95"
      height="95"
      viewBox={`0 0 ${vec.width} ${vec.height}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d={vec.d}
        stroke="#9E7B4F"
        strokeOpacity="0.85"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

/**
 * Grup Initials & olive branches (154×118) di bagian atas Cover
 * Memadukan monogram kaligrafi Arab emas "ولدان صفيا" dengan olive wreath & laurel leaves.
 */
export function MonogramCrest() {
  const { oliveWreath, laurelLeft, laurelRight } = FIGCRAFT_VECTORS;
  return (
    <div className="monogram-crest" aria-label="Monogram kaligrafi Shofia dan Wildan">
      <svg
        className="monogram-crest-wreath"
        viewBox={`0 0 ${oliveWreath.width} ${oliveWreath.height}`}
        fill="none"
        aria-hidden="true"
      >
        <path
          d={oliveWreath.d}
          stroke="#CCAE78"
          strokeWidth="1.05"
          strokeLinecap="round"
          fill="none"
        />
      </svg>

      <svg
        className="monogram-crest-laurel-left"
        viewBox={`0 0 ${laurelLeft.width} ${laurelLeft.height}`}
        fill="none"
        aria-hidden="true"
      >
        <path
          d={laurelLeft.fillD}
          fill="rgba(176, 149, 90, 0.47)"
          stroke="#CCB078"
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
      </svg>

      <svg
        className="monogram-crest-laurel-right"
        viewBox={`0 0 ${laurelRight.width} ${laurelRight.height}`}
        fill="none"
        aria-hidden="true"
      >
        <path
          d={laurelRight.fillD}
          fill="rgba(176, 149, 90, 0.47)"
          stroke="#CCB078"
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
      </svg>

      <img
        className="monogram-crest-img"
        src="/assets/monogram-shofia-wildan.png?v=2"
        alt="Kaligrafi Arab Shofia dan Wildan"
      />
    </div>
  );
}

/**
 * Ornamen Sudut / Bintang (78×78) untuk sudut atas panel ivory 02 / The big day
 */
export function IvoryCornerStar({ position = 'tl' }) {
  const vec =
    position === 'tr' ? FIGCRAFT_VECTORS.ivoryCornerTR : FIGCRAFT_VECTORS.ivoryCornerTL;
  return (
    <svg
      className={`ivory-corner ivory-corner--${position}`}
      width="78"
      height="78"
      viewBox={`0 0 ${vec.width} ${vec.height}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d={vec.d}
        stroke="#A88A57"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

/**
 * Pemisah / Intan (50×12) untuk panel ivory
 */
export function SectionDiamondDivider({ className = '' }) {
  const { sectionDiamondDivider } = FIGCRAFT_VECTORS;
  return (
    <svg
      className={className}
      width="50"
      height="12"
      viewBox={`0 0 ${sectionDiamondDivider.width} ${sectionDiamondDivider.height}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d={sectionDiamondDivider.fillD}
        fill="#CCAE78"
        stroke="#A88A57"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Garis pemisah horizontal ivory (Hairline #D0C4AD + Pemisah / Intan di tengah)
 */
export function IvorySectionRule({ className = '' }) {
  return (
    <div className={`ivory-rule ${className}`.trim()} aria-hidden="true">
      <span className="ivory-rule-line" />
      <SectionDiamondDivider className="ivory-rule-diamond" />
      <span className="ivory-rule-line" />
    </div>
  );
}

/**
 * Medali ikon ganda emerald-emas untuk Ceremony, Reception, dan Timeline.
 * Menggunakan path vektor asli dari Web Undangan.figcraft.
 */
export function EventMedallion({ icon = 'masjid', size = 'lg' }) {
  const iconMap = {
    masjid: FIGCRAFT_VECTORS.iconMasjid,
    jamuan: FIGCRAFT_VECTORS.iconJamuan,
    keluarga: FIGCRAFT_VECTORS.iconKeluarga,
    rumahKeluarga: FIGCRAFT_VECTORS.iconRumahKeluarga,
  };
  const vec = iconMap[icon] || iconMap.masjid;
  const isLarge = size === 'lg';

  return (
    <div
      className={`event-medallion event-medallion--${isLarge ? 'lg' : 'sm'}`}
      aria-hidden="true"
    >
      <span className="event-medallion-inner" />
      <svg
        className="event-medallion-icon"
        viewBox={`0 0 ${vec.width} ${vec.height}`}
        fill="none"
      >
        <path
          d={vec.d}
          stroke="#F5D9A2"
          strokeWidth="1.55"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    </div>
  );
}

/**
 * Titik Timeline / Milestone (13×13) dengan gradien emas vertikal
 */
export function TimelineMilestone() {
  return <span className="timeline-milestone" aria-hidden="true" />;
}

/**
 * Ikon Gembok emas (18×21) untuk header & layar kunci Admin / Kehadiran tamu
 */
export function LockIcon({ className = '' }) {
  const { iconGembok } = FIGCRAFT_VECTORS;
  return (
    <svg
      className={className}
      width="18"
      height="21"
      viewBox={`0 0 ${iconGembok.width} ${iconGembok.height}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d={iconGembok.d}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

/**
 * Ikon Cincin Pernikahan ganda emas minimalis (Save the Date)
 */
export function WeddingRingsIcon({ className = '' }) {
  return (
    <svg
      className={className}
      width="62"
      height="62"
      viewBox="0 0 56 56"
      fill="none"
      aria-hidden="true"
    >
      {/* Berlian atas */}
      <path
        d="M21 12.5L24.5 9H31.5L35 12.5L28 19.5L21 12.5Z"
        stroke="#9E7B4F"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M21 12.5H35M24.5 9L28 19.5L31.5 9"
        stroke="#9E7B4F"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Cincin kiri */}
      <circle cx="22.5" cy="34.5" r="11.5" stroke="#9E7B4F" strokeWidth="1.75" />
      <circle cx="22.5" cy="34.5" r="8.2" stroke="#CDA86E" strokeWidth="0.95" opacity="0.85" />
      {/* Cincin kanan */}
      <circle cx="33.5" cy="34.5" r="11.5" stroke="#9E7B4F" strokeWidth="1.75" />
      <circle cx="33.5" cy="34.5" r="8.2" stroke="#CDA86E" strokeWidth="0.95" opacity="0.85" />
    </svg>
  );
}

/**
 * Ikon Rumah emas minimalis dengan pintu lengkung (Alamat tunggal)
 */
export function VenueHouseIcon({ className = '' }) {
  return (
    <svg
      className={className}
      width="56"
      height="48"
      viewBox="0 0 56 48"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 22.5L28 8L48 22.5"
        stroke="#9E7B4F"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.5 21V39.5C14.5 40.6 15.4 41.5 16.5 41.5H39.5C40.6 41.5 41.5 40.6 41.5 39.5V21"
        stroke="#9E7B4F"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M23 41.5V30.5C23 27.74 25.24 25.5 28 25.5C30.76 25.5 33 27.74 33 30.5V41.5"
        stroke="#9E7B4F"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

