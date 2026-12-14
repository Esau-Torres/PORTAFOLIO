import Link from 'next/link';
import { getLocale, getTranslations } from 'next-intl/server';

export default async function NotFound() {
  const t = await getTranslations('notFound');
  const locale = await getLocale();

  return (
    <main id="main-content" tabIndex={-1} className="container py-5">
      <h1>{t('ttl1')}</h1>
      <p>{t('txt1')}</p>
      <Link href={`/${locale}`}>{t('txt2')}</Link>
    </main>
  );
}
