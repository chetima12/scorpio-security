import type {Metadata} from 'next';
import {createPageMetadata} from '@/lib/seo';
import {hasLocale} from 'next-intl';
import {getMessages, getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing} from '@/i18n/routing';
import ContactPage from '@/components/pages/ContactPage';

type Props = {
  params: Promise<{locale: string}>;
};

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {locale} = await params;

  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations({locale, namespace: 'ContactPage'});

  return createPageMetadata({
    page: 'contact',
    locale: locale as 'fr' | 'en',
    title: t('metaTitle'),
    description: t('metaDescription')
  });
}

export default async function ContactRoute({params}: Props) {
  const {locale} = await params;

  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);

  const messages = await getMessages({locale});

  return (
    <ContactPage
      locale={locale}
      messages={messages.ContactPage as Record<string, string>}
    />
  );
}
