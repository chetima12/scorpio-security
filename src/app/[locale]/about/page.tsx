import type {Metadata} from 'next';
import {createPageMetadata} from '@/lib/seo';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing} from '@/i18n/routing';
import AboutPage from '@/components/pages/AboutPage';

type Props = {
  params: Promise<{locale: string}>;
};

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {locale} = await params;

  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations({locale, namespace: 'AboutPage'});

  return createPageMetadata({
    page: 'about',
    locale: 'en',
    title: t('metaTitle'),
    description: t('metaDescription')
  });
}

export default async function EnglishAboutPage({params}: Props) {
  const {locale} = await params;

  if (locale !== 'en') notFound();

  setRequestLocale(locale);

  return <AboutPage locale="en" />;
}
