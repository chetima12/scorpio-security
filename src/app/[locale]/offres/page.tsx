
import type {Metadata} from 'next';
import {createPageMetadata} from '@/lib/seo';
import {getMessages, getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import OffersPage, {type OffersMessages} from '@/components/pages/OffersPage';

type Props = {
  params: Promise<{locale: string}>;
};

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {locale} = await params;

  if (locale !== 'fr') notFound();

  const t = await getTranslations({locale: 'fr', namespace: 'OffersPage'});

  return createPageMetadata({
    page: 'offers',
    locale: 'fr',
    title: t('metaTitle'),
    description: t('metaDescription')
  });
}

export default async function FrenchOffersRoute({params}: Props) {
  const {locale} = await params;

  if (locale !== 'fr') notFound();

  setRequestLocale('fr');
  const messages = await getMessages({locale: 'fr'});

  return (
    <OffersPage
      locale="fr"
      messages={messages.OffersPage as OffersMessages}
    />
  );
}

