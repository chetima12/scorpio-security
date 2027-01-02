import type {Metadata} from 'next';
import {createPageMetadata} from '@/lib/seo';
import {getMessages, getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import AdvertisingPage, {type AdvertisingMessages} from '@/components/pages/AdvertisingPage';

type Props = {
  params: Promise<{locale: string}>;
};

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {locale} = await params;

  if (locale !== 'en') notFound();

  const t = await getTranslations({
    locale: 'en',
    namespace: 'AdvertisingPage'
  });

  return createPageMetadata({
    page: 'advertising',
    locale: 'en',
    title: t('metaTitle'),
    description: t('metaDescription')
  });
}

export default async function EnglishAdvertisingRoute({params}: Props) {
  const {locale} = await params;

  if (locale !== 'en') notFound();

  setRequestLocale('en');

  const messages = await getMessages({locale: 'en'});

  return (
    <AdvertisingPage
      locale="en"
      messages={messages.AdvertisingPage as AdvertisingMessages}
    />
  );
}
