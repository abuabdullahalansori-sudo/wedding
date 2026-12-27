import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useWeddingConfig } from '../lib/weddingSettings';
import { ScrollTrigger } from '../lib/smoothScroll';
import { AnimatedWords } from './motion/AnimatedWords';
import { RevealBlock } from './motion/RevealBlock';
import {
  CoverCornerStar,
  GoldSprig,
  HeartOutline,
  MonogramCrest,
  PrayerDiamondDivider,
} from './Ornaments';

/**
 * Layar 01 / Cover (418 × 1850)
 * Menampilkan Basmalah, monogram kaligrafi Arab + olive wreath, nama pasangan,
 * ilustrasi pasangan Islami dengan 4 directional edge fades, dan Doa Pernikahan.
 */
export function CoverSection() {
  const WEDDING_CONFIG = useWeddingConfig();
  const reduce = useReducedMotion();

  return (
    <motion.article
      className="cover-card"
      aria-label="Sampul Undangan Shofia dan Wildan"
      initial={reduce ? false : { opacity: 0, y: 40, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* 4 Bintang sudut emas */}
      <CoverCornerStar position="tl" />
      <CoverCornerStar position="tr" />
      <CoverCornerStar position="bl" />
      <CoverCornerStar position="br" />

      {/* Foil edge border 2px #DFCD9D */}
      <div className="cover-foil-border" aria-hidden="true" />

      {/* Basmalah RTL — tidak dipecah per kata agar ligatur Arab utuh */}
      <RevealBlock as="p" hover="none" className="cover-basmalah" lang="ar" dir="rtl">
        {WEDDING_CONFIG.prayer.basmalah}
      </RevealBlock>

      {/* Monogram kaligrafi Arab & olive/laurel wreath */}
      <RevealBlock className="cover-crest-wrap" delay={0.2} hover="glow">
        <MonogramCrest />
      </RevealBlock>

      {/* Pengumuman pernikahan */}
      <header className="cover-announcement">
        <RevealBlock
          as="p"
          className="cover-eyebrow-ar"
          lang="ar"
          dir="rtl"
          delay={0.3}
          hover="none"
        >
          {WEDDING_CONFIG.announcementEyebrowAr}
        </RevealBlock>
        <AnimatedWords
          as="p"
          className="cover-eyebrow"
          text={WEDDING_CONFIG.announcementEyebrow}
          delay={0.35}
          stagger={0.08}
        />
        <AnimatedWords
          as="h1"
          className="cover-name-top"
          text={WEDDING_CONFIG.brideName}
          delay={0.45}
        />
        <AnimatedWords
          as="p"
          className="cover-ampersand"
          text="&"
          delay={0.6}
        />
        <AnimatedWords
          as="p"
          className="cover-name-bottom"
          text={WEDDING_CONFIG.groomName}
          delay={0.7}
        />

        <RevealBlock className="cover-sprig-divider" delay={0.8} hover="none" aria-hidden="true">
          <span className="cover-hairline" />
          <span className="cover-sprig-center">
            <GoldSprig />
          </span>
          <span className="cover-hairline" />
        </RevealBlock>

        <AnimatedWords
          as="p"
          className="cover-date"
          text={WEDDING_CONFIG.dateDots}
          delay={0.85}
          stagger={0.06}
        />
        <RevealBlock as="p" className="cover-day-bilingual" delay={0.95} hover="none">
          <span lang="ar" dir="rtl">{WEDDING_CONFIG.dayNameAr}</span>
          <span className="bilingual-dot" aria-hidden="true">·</span>
          <span>{WEDDING_CONFIG.dayName}</span>
        </RevealBlock>
      </header>

      {/* Ilustrasi pasangan Islami dengan 4 emerald edge fades */}
      <RevealBlock className="cover-illustration-wrap" amount={0.2} hover="lift">
        <img
          className="cover-illustration-img"
          src="/assets/couple-illustration.jpg?v=3"
          alt="Ilustrasi pasangan pengantin Shofia dan Wildan"
          onLoad={() => ScrollTrigger.refresh()}
        />
        <span className="cover-fade cover-fade--top" aria-hidden="true" />
        <span className="cover-fade cover-fade--bottom" aria-hidden="true" />
        <span className="cover-fade cover-fade--left" aria-hidden="true" />
        <span className="cover-fade cover-fade--right" aria-hidden="true" />
      </RevealBlock>

      {/* Pemisah doa: Intan emas (celah tengah) + Heart / Outline */}
      <RevealBlock className="cover-prayer-divider" hover="glow" aria-hidden="true">
        <PrayerDiamondDivider className="cover-prayer-lines" />
        <span className="cover-prayer-heart">
          <HeartOutline />
        </span>
      </RevealBlock>

      {/* Blok Doa Pengantin (HR. Abu Dawud no. 2130) */}
      <RevealBlock
        as="section"
        className="cover-prayer-block"
        aria-label="Doa Pengantin"
        amount={0.2}
        hover="glow"
      >
        <p className="cover-prayer-label-ar" lang="ar" dir="rtl">
          {WEDDING_CONFIG.prayer.labelAr}
        </p>
        <h2 className="cover-prayer-title">{WEDDING_CONFIG.prayer.title}</h2>
        <p className="cover-prayer-arabic" lang="ar" dir="rtl">
          {WEDDING_CONFIG.prayer.arabic}
        </p>
        <p className="cover-prayer-text">{WEDDING_CONFIG.prayer.translation}</p>
        <p className="cover-prayer-source">{WEDDING_CONFIG.prayer.source}</p>
        <RevealBlock className="cover-bottom-sprig" hover="glow">
          <GoldSprig />
        </RevealBlock>
      </RevealBlock>
    </motion.article>
  );
}
