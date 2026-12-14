'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AnimatedButton from '../animation/AnimatedButton';
import Dialog from './Dialog';
import LanguageSwitcher from './LanguageSwitcher';
import styles from '@/app/assets/styles/layout.module.css';

export default function Header() {
  const pathname = usePathname();
  return <Navigation key={pathname} pathname={pathname} />;
}

function Navigation({ pathname }: { pathname: string }) {
  const t = useTranslations('Navbar');
  const locale = useLocale();
  const cvFile = locale === 'en' ? 'Resume-Esau-Torres-EN.pdf' : 'CV-Esau-Torres-ES.pdf';
  const [open, setOpen] = useState(false);
  const brand = useRef<HTMLAnchorElement>(null);
  const closeMenu = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia('(min-width: 992px)');
    function switchLayout() {
      if (desktop.matches) {
        setOpen(false);
        // El activador móvil ya no es visible en este ancho.
        requestAnimationFrame(() => brand.current?.focus({ preventScroll: true }));
      }
    }
    desktop.addEventListener('change', switchLayout);
    return () => desktop.removeEventListener('change', switchLayout);
  }, [open]);

  const links = [
    { href: `/${locale}`, label: t('home') },
    { href: `/${locale}/pages/about`, label: t('about') },
    { href: `/${locale}/pages/proyectos`, label: t('projects') },
  ];

  const navigation = (
    <nav className={styles.navigation} aria-label={t('txt7')}>
      <div className={styles.links}>
        {links.map(({ href, label }) => (
          <Link key={href} href={href} onClick={closeMenu} aria-current={pathname === href ? 'page' : undefined}>
            {label}
          </Link>
        ))}
      </div>
      <LanguageSwitcher onLanguageSelect={closeMenu} />
      <AnimatedButton className={styles.action} href={`/docs/${cvFile}`} download={cvFile} onClick={closeMenu}>
        <i className="bi bi-download" aria-hidden="true" />{t('download_cv')}
      </AnimatedButton>
    </nav>
  );

  return (
    <header className={styles.header}>
      <a href="#main-content" className={styles.skip}>{t('txt8')}</a>
      <div className={`container ${styles.bar}`}>
        <Link ref={brand} href={`/${locale}`} className={styles.brand} aria-label={t('home')}>
          <svg viewBox="0 0 52 32" width="52" height="32" fill="none" stroke="currentColor" strokeWidth="3.5" aria-hidden="true">
            <path d="M15 7 4 16l11 9m22-18 11 9-11 9" />
            <path d="M31 2 21 30" stroke="var(--accent)" />
          </svg>
        </Link>
        <button
          type="button"
          className={`${styles.iconButton} ${styles.toggle}`}
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-label={t('txt2')}
          onClick={(event) => {
            event.currentTarget.focus();
            setOpen(true);
          }}
        >
          <i className="bi bi-list" aria-hidden="true" />
        </button>
        {open ? (
          <Dialog menu title={t('txt7')} closeLabel={t('txt3')} onDismiss={closeMenu}>
            {navigation}
          </Dialog>
        ) : navigation}
      </div>
    </header>
  );
}
