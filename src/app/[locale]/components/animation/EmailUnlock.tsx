'use client';

import { useState } from 'react';
import styles from '@/app/assets/styles/About.module.css';

type Props = { email: string; contact: string; label: string };

export default function EmailUnlock({ email, contact, label }: Props) {
  const [unlocked, setUnlocked] = useState(false);

  // Conserva el gesto nativo de mailto incluso sin animación o sin JavaScript.
  return (
    <a
      href={`mailto:${email}`}
      className={styles.email}
      data-unlocked={unlocked}
      aria-label={unlocked ? label : undefined}
      onClick={() => setUnlocked(true)}
    >
      <svg viewBox="0 0 32 32" className={styles.lock} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M10 14V9a6 6 0 0 1 12 0v5" />
        <rect x="6" y="14" width="20" height="15" rx="4" />
        <path d="M16 19v5" />
      </svg>
      <span className={styles.address}>{unlocked ? email : contact}</span>
      <i className={`bi ${unlocked ? 'bi-envelope-open' : 'bi-envelope'}`} aria-hidden="true" />
    </a>
  );
}
