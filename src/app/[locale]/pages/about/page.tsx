import { getTranslations } from 'next-intl/server';
import EmailUnlock from '../../components/animation/EmailUnlock';
import SkillCategory from '../../components/animation/SkillCategory';
import styles from '@/app/assets/styles/About.module.css';

const phone = '7490-7343';
const email = 'davidesau140@gmail.com';
const location = 'San Salvador';

export async function generateMetadata() {
  const t = await getTranslations('metadata');
  return { title: t('ttl2') };
}

export default async function About() {
  const t = await getTranslations('about');
  const contacts = [
    {
      value: phone, label: t('txt15', { value: phone }), icon: 'whatsapp',
      href: `https://wa.me/503${phone.replace(/-/g, '')}`,
    },
    {
      value: location, label: t('txt17', { value: location }), icon: 'geo-alt',
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`,
    },
  ];

  return (
    <main id="main-content" tabIndex={-1}>
      <div className={`container ${styles.profile}`}>
        <div className="row gy-4">
          <div className="col-lg-5">
            <h1>{t('ttl1')}</h1>
            <ul className={styles.contacts}>
              <li>
                <EmailUnlock email={email} contact={t('txt18')} label={t('txt16', { value: email })} />
              </li>
              {contacts.map(({ value, label, href, icon }) => (
                <li key={icon}>
                  <a href={href} aria-label={label} target="_blank" rel="noopener noreferrer">
                    <i className={`bi bi-${icon}`} aria-hidden="true" />{value}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-lg-7">
            <p className={styles.lead}>{t('txt1')}</p>
          </div>
        </div>
        <div className={`row gy-5 ${styles.details}`}>
          <div className="col-lg-7">
            <section>
              <h2>{t('ttl2')}</h2>
              <p>{t('txt2')}</p>
            </section>
            <section>
              <h2>{t('ttl3')}</h2>
              <div className={styles.history}>
                <h3>{t('txt3')}</h3>
                <p>{t('txt4')}</p>
                <h3>{t('txt5')}</h3>
                <p>{t('txt6')}</p>
                <p>{t.rich('txt7', {
                  site: (text) => <a href="https://tkiero.app/" rel="noopener noreferrer">{text}</a>,
                })}</p>
              </div>
              <p>{t('txt8')}</p>
            </section>
          </div>
          <div className="col-lg-4 offset-lg-1">
            <SkillCategory title={t('ttl4')} skills={['Node.js', 'Figma', t('txt11'), 'Bitbucket', 'Adobe Photoshop', 'Adobe Illustrator']} />
            <SkillCategory title={t('ttl5')} skills={[t('txt9'), t('txt10')]} />
            <SkillCategory title={t('ttl6')} skills={['MySQL', t('txt12'), t('txt13'), t('txt14'), 'MongoDB']} />
          </div>
        </div>
      </div>
    </main>
  );
}
