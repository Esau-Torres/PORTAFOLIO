import 'bootstrap/dist/css/bootstrap.min.css';
import type { Metadata } from "next";
import { Inter, SpecialGothicExpandedOne } from '@/app/assets/fonts/index';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations } from 'next-intl/server';
import '@/app/assets/styles/globals.css';

import Header from '@/app/[locale]/components/layout/Header';
import Footer from '@/app/[locale]/components/layout/Footer';

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Pick<Props, 'params'>): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'metadata' });
  return { title: t('ttl1'), description: t('txt1') };
}

export default async function LocaleLayout({
  children,
  params
}: Props) {

  const { locale } = await params;
  const messages = await getMessages();

  return (
    <html lang={locale} className={`${SpecialGothicExpandedOne.variable} ${Inter.variable}`}>
      <body>
        <NextIntlClientProvider messages={messages}>
          <Header />
          {children}
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
