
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

  if (locale !== 'en') notFound();

  const t = await getTranslations({locale: 'en', namespace: 'OffersPage'});

  return createPageMetadata({
    page: 'offers',
    locale: 'en',
    title: t('metaTitle'),
    description: t('metaDescription')
  });
}

export default async function EnglishOffersRoute({params}: Props) {
  const {locale} = await params;

  if (locale !== 'en') notFound();

  setRequestLocale('en');
  const messages = await getMessages({locale: 'en'});

  return (
    <OffersPage
      locale="en"
      messages={messages.OffersPage as OffersMessages}
    />
  );
}

