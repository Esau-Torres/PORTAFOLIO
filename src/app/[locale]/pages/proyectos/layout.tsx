import { getTranslations } from 'next-intl/server';

export async function generateMetadata() {
  const t = await getTranslations('metadata');
  return { title: t('ttl3') };
}

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
