'use client';

import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';

const MotionLink = motion.create(Link);
const motionQuery = typeof window === 'undefined' ? null : window.matchMedia?.('(prefers-reduced-motion: reduce)');

function subscribe(onChange) {
  motionQuery?.addEventListener('change', onChange);
  return () => motionQuery?.removeEventListener('change', onChange);
}

// Las acciones de portada y descarga son enlaces, nunca botones dentro de enlaces.
export default function AnimatedButton({ children, href, ...props }) {
  const fallback = useReducedMotion();
  const reduce = useSyncExternalStore(subscribe, () => motionQuery?.matches, () => true) ?? fallback;
  const Anchor = props.download ? motion.a : MotionLink;
  return (
    <Anchor
      {...props}
      href={href}
      initial={false}
      animate={{ y: 0, scale: 1 }}
      whileHover={{ y: reduce ? 0 : -2 }}
      whileTap={{ scale: reduce ? 1 : 0.98 }}
      transition={{ duration: reduce ? 0 : 0.16 }}
    >
      {children}
    </Anchor>
  );
}
