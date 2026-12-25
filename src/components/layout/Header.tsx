import {getTranslations} from 'next-intl/server';
import HeaderClient from './HeaderClient';

type Props = {
  locale: 'fr' | 'en';
};

export default async function Header({locale}: Props) {
  const t = await getTranslations({locale, namespace: 'Navigation'});

  return (
    <HeaderClient
      locale={locale}
      labels={{
        home: t('home'),
        about: t('about'),
        services: t('services'),
        projects: t('projects'),
        contact: t('contact'),
        quote: t('quote')
      }}
    />
  );
}
