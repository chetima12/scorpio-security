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

  if (locale !== 'fr') notFound();

  const t = await getTranslations({
    locale: 'fr',
    namespace: 'AdvertisingPage'
  });

  return createPageMetadata({
    page: 'advertising',
    locale: 'fr',
    title: t('metaTitle'),
    description: t('metaDescription')
  });
}

export default async function FrenchAdvertisingRoute({params}: Props) {
  const {locale} = await params;

  if (locale !== 'fr') notFound();

  setRequestLocale('fr');

  const messages = await getMessages({locale: 'fr'});

  return (
    <AdvertisingPage
      locale="fr"
      messages={messages.AdvertisingPage as AdvertisingMessages}
    />
  );
}
