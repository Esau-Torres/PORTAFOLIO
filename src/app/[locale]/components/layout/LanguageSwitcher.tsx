import { usePathname, useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import styles from '@/app/assets/styles/layout.module.css';

export default function LanguageSwitcher({ onLanguageSelect }: { onLanguageSelect: () => void }) {
  const t = useTranslations('Navbar');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <label className={styles.language}>
      <span className="visually-hidden">{t('txt1')}</span>
      <select
        value={locale}
        title={t('txt4')}
        onChange={(event) => {
          const parts = pathname.split('/');
          parts[1] = event.currentTarget.value;
          onLanguageSelect();
          router.push(parts.join('/') + window.location.search + window.location.hash);
        }}
      >
        <option value="en" lang="en">{t('txt5')}</option>
        <option value="es" lang="es">{t('txt6')}</option>
      </select>
    </label>
  );
}
