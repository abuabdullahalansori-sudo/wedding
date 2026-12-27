import React, { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AnimatedEmote } from './AnimatedEmote';

/**
 * Hook + overlay untuk efek kejutan emot melayang naik (burst)
 * setiap kali tamu mengklik emot di form atau tombol reaction pada komentar.
 */
export function useEmoteBurst() {
  const [bursts, setBursts] = useState([]);
  const idCounter = useRef(0);

  const triggerBurst = useCallback(({ id, pack = 'noto' }, event) => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let originX = window.innerWidth / 2;
    let originY = window.innerHeight / 2;

    if (event?.currentTarget) {
      const rect = event.currentTarget.getBoundingClientRect();
      originX = rect.left + rect.width / 2;
      originY = rect.top + rect.height / 2;
    } else if (typeof event?.clientX === 'number') {
      originX = event.clientX;
      originY = event.clientY;
    }

    const batchId = ++idCounter.current;
    const offsets = [-56, -24, 0, 28, 58];
    const particles = offsets.map((driftX, idx) => ({
      key: `${batchId}-${idx}`,
      emoteId: id,
      pack,
      x: originX,
      y: originY,
      driftX: driftX + (Math.random() * 14 - 7),
      riseY: -96 - Math.random() * 58,
      rotate: (idx % 2 === 0 ? -1 : 1) * (10 + Math.random() * 18),
      delay: idx * 0.04,
      size: idx === 2 ? 30 : 22,
    }));

    setBursts((prev) => [...prev.slice(-20), ...particles]);

    window.setTimeout(() => {
      const keySet = new Set(particles.map((p) => p.key));
      setBursts((prev) => prev.filter((item) => !keySet.has(item.key)));
    }, 1250);
  }, []);

  return { bursts, triggerBurst };
}

export function FloatingEmoteBurst({ bursts }) {
  return (
    <div className="emote-burst-layer" aria-hidden="true">
      <AnimatePresence>
        {bursts.map((p) => (
          <motion.div
            key={p.key}
            className="emote-burst-particle"
            style={{ left: p.x, top: p.y }}
            initial={{ x: '-50%', y: '-50%', scale: 0.4, opacity: 1, rotate: 0 }}
            animate={{
              x: `calc(-50% + ${p.driftX}px)`,
              y: `calc(-50% + ${p.riseY}px)`,
              scale: [0.4, 1.18, 0.85],
              opacity: [1, 1, 0],
              rotate: p.rotate,
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 1.05,
              delay: p.delay,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <AnimatedEmote id={p.emoteId} pack={p.pack} size={p.size} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
