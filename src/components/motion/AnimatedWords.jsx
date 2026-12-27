import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from '../../lib/smoothScroll';

/**
 * Animasi judul & teks muncul per kata menggunakan GSAP + ScrollTrigger.
 * Gaya: kata naik pelan dari bawah + fade + sedikit blur.
 */
export function AnimatedWords({
  as = 'span',
  text,
  className = '',
  delay = 0,
  stagger = 0.07,
  start = 'top 95%',
  style,
}) {
  const ref = useRef(null);
  const Tag = as;
  const words = String(text ?? '')
    .split(' ')
    .filter(Boolean);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;

    const ctx = gsap.context(() => {
      const wordNodes = el.querySelectorAll('.anim-word');
      gsap.fromTo(
        wordNodes,
        { yPercent: 60, opacity: 0, filter: 'blur(8px)' },
        {
          yPercent: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.9,
          ease: 'power3.out',
          stagger,
          delay,
          scrollTrigger: {
            trigger: el,
            start,
            once: true,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [text, delay, stagger, start]);

  return (
    <Tag
      ref={ref}
      className={`${className} anim-words`.trim()}
      aria-label={text}
      style={style}
    >
      {words.map((word, index) => (
        <React.Fragment key={`${word}-${index}`}>
          <span className="anim-word" aria-hidden="true">
            {word}
          </span>
          {index < words.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </Tag>
  );
}
