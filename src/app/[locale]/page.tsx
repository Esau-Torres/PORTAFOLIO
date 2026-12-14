import Link from 'next/link';
import { getLocale, getTranslations } from 'next-intl/server';
import AnimatedButton from './components/animation/AnimatedButton';
import Certificados from './components/home/Certificados';
import styles from '@/app/assets/styles/page.module.css';
import layout from '@/app/assets/styles/layout.module.css';

function StackIllustration() {
  return (
    <svg className={styles.stack} viewBox="0 0 420 410" aria-hidden="true" focusable="false">
      <g stroke="currentColor" fill="none">
        <path strokeDasharray="4 7" d="M210 10v390M10 100l400 210M410 100 10 310M50 65v290M370 65v290" />
        <path d="M20 50h24m-12-12v24m344 298h24m-12-12v24" />
        {[2, 1, 0].map((layer) => (
          <g key={layer} transform={`translate(0 ${layer * 65})`}>
            <path d="M50 137v12l160 84 160-84v-12" fill="var(--base)" />
            <path d="M50 137l160-84 160 84-160 84Z" fill="var(--panel)" stroke={layer ? 'currentColor' : '#bda4ff'} />
            <path d="M75 141l135 71 135-71" stroke={layer === 1 ? '#82ff06' : '#8a00ff'} strokeWidth="3" />
          </g>
        ))}
        <path d="M174 114l-43 23 43 23m72-46 43 23-43 23m-18-61-36 76" stroke="white" strokeWidth="9" strokeLinejoin="round" />
        <circle cx="50" cy="267" r="5" fill="#82ff06" />
        <circle cx="370" cy="137" r="5" fill="#bda4ff" />
      </g>
    </svg>
  );
}

export default async function Home() {
  const t = await getTranslations('home');
  const locale = await getLocale();
  const projects = `/${locale}/pages/proyectos`;
  const skills = [
    { title: t('ttl3'), text: t('txt6'), icon: 'palette' },
    { title: t('ttl8'), text: t('txt8'), icon: 'window' },
    { title: t('ttl4'), text: t('txt9'), icon: 'database' },
    { title: t('ttl9'), text: t('txt10'), icon: 'hdd-stack' },
    { title: t('ttl10'), text: t('txt11'), icon: 'speedometer2' },
    { title: t('ttl5'), text: t('txt12'), icon: 'code-slash' },
    { title: t('ttl11'), text: t('txt19'), icon: 'layers' },
    { title: t('ttl6'), text: t('txt20'), icon: 'brush' },
  ];
  const softSkills = [
    { text: t('txt13'), icon: 'chat-square-text' },
    { text: t('txt14'), icon: 'compass' },
    { text: t('txt15'), icon: 'activity' },
    { text: t('txt16'), icon: 'puzzle' },
    { text: t('txt17'), icon: 'arrow-repeat' },
    { text: t('txt18'), icon: 'people' },
  ];

  return (
    <main id="main-content" tabIndex={-1}>
      <div className="container">
        <div className={`row align-items-center ${styles.hero}`}>
          <div className="col-lg-8">
            <h1>{t('ttl1')}</h1>
            <p>{t.rich('txt3', { intro: (text) => <strong>{text}</strong> })}</p>
            <div className={styles.actions}>
              <AnimatedButton href={projects} className={layout.action}>
                {t('txt4')}<i className="bi bi-arrow-up-right" aria-hidden="true" />
              </AnimatedButton>
              <AnimatedButton href={`/${locale}/pages/about`} className={layout.secondary}>
                {t('txt5')}
              </AnimatedButton>
            </div>
          </div>
          <div className="col-lg-4 d-none d-lg-block"><StackIllustration /></div>
        </div>

        <section className={styles.section}>
          <h2>{t('ttl2')}</h2>
          <div className="row row-cols-1 row-cols-sm-2 row-cols-xl-4 g-3">
            {skills.map(({ title, text, icon }, index) => (
              <div className="col" key={icon}>
                <div className={styles.skill}>
                  <div className={styles.trace} aria-hidden="true">
                    <i className={`bi bi-${icon}`} />
                    <svg viewBox="0 0 100 32" fill="none" stroke="currentColor">
                      <path d="M0 16h33L45 4h55M0 24h48l8-8h32" />
                      <circle cx="89" cy="16" r="3" />
                    </svg>
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <h3 id={`skill-${icon}`}>{title}</h3>
                  <p>{text}</p>
                  <Link href={projects} id={`more-${icon}`} aria-labelledby={`more-${icon} skill-${icon}`}>
                    {t('txt7')} <i className="bi bi-arrow-right" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2>{t('ttl7')}</h2>
          <ul className={`row row-cols-1 row-cols-md-2 row-cols-xl-3 gy-3 ${styles.softSkills}`}>
            {softSkills.map(({ text, icon }) => (
              <li className="col" key={icon}>
                <div>
                  <i className={`bi bi-${icon}`} aria-hidden="true" />
                  <span>{text}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>
        <Certificados />
      </div>
    </main>
  );
}
