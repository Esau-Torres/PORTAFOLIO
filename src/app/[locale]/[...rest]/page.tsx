import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';

export async function generateMetadata() {
  const t = await getTranslations('notFound');
  return { title: t('ttl1') };
}

export default function CatchAllPage() {
  notFound();
}
