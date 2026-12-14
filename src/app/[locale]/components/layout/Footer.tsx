import Link from 'next/link';
import { getLocale, getNow, getTranslations } from 'next-intl/server';
import styles from '@/app/assets/styles/layout.module.css';

export default async function Footer() {
  const t = await getTranslations('Footer');
  const locale = await getLocale();
  const year = (await getNow()).getFullYear();
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className="row gy-4">
          <div className="col-lg-5">
            <span className={styles.monogram}>DT</span>
            <p>{t('description')}</p>
          </div>
          <nav className="col-sm-5 col-lg-3" aria-labelledby="footer-navigation">
            <h2 id="footer-navigation">{t('ttl1')}</h2>
            <Link href={`/${locale}`}>{t('txt1')}</Link>
            <Link href={`/${locale}/pages/about`}>{t('txt2')}</Link>
            <Link href={`/${locale}/pages/proyectos`}>{t('txt3')}</Link>
          </nav>
          <div className="col-sm-7 col-lg-4">
            <h2>{t('txt4')}</h2>
            <a href="https://github.com/Esau-Torres/" target="_blank" rel="noopener noreferrer">
              <i className="bi bi-github" aria-hidden="true" />{t('txt6')}
            </a>
            <a href="mailto:davidesau140@gmail.com">
              <i className="bi bi-envelope" aria-hidden="true" />davidesau140@gmail.com
            </a>
            <a href="https://www.linkedin.com/in/esaú-torres-516b10306" target="_blank" rel="noopener noreferrer">
              <i className="bi bi-linkedin" aria-hidden="true" />LinkedIn
            </a>
          </div>
        </div>
        <p className={styles.copyright}>{t('txt7', { year })}</p>
      </div>
    </footer>
  );
}
