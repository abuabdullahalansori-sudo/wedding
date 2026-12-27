import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

const EASE = [0.22, 1, 0.36, 1];
const HOVER = {
  glow: { y: -3, filter: 'drop-shadow(0 10px 22px rgba(215, 181, 116, 0.30))' },
  lift: { y: -4, filter: 'drop-shadow(0 16px 30px rgba(215, 181, 116, 0.28))' },
  none: undefined,
};

/**
 * Wrapper Motion untuk animasi masuk blok/card saat masuk viewport
 * dan efek hover (terangkat + glow emas halus) / tap di HP.
 */
export function RevealBlock({
  as = 'div',
  className,
  children,
  delay = 0,
  amount = 0.25,
  hover = 'glow',
  ...rest
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as];

  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y: 32 }}
      whileInView={{
        opacity: 1,
        y: 0,
        filter: 'drop-shadow(0 0 0 rgba(215, 181, 116, 0))',
      }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      whileHover={reduce ? undefined : HOVER[hover]}
      whileTap={reduce ? undefined : { scale: 0.985 }}
      {...rest}
    >
      {children}
    </Comp>
  );
}
