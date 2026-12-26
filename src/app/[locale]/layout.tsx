import {hasLocale, NextIntlClientProvider} from 'next-intl';
import {
  getMessages,
  setRequestLocale
} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing} from '@/i18n/routing';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/common/WhatsAppButton';
import '../globals.css';

type Props = {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export default async function LocaleLayout({children, params}: Props) {
  const {locale} = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'SCORPIO SARL',
    description:
      locale === 'fr'
        ? 'Entreprise spécialisée dans la sécurité, la surveillance et la protection au Cameroun.'
        : 'Company specializing in security, surveillance and protection in Cameroon.',
    telephone: [
      '+237682509030',
      '+237690408319'
    ],
    email: [
      'scorpiosarl44@gmail.com',
      'charlybipounddamb@yahoo.fr'
    ],
    areaServed: {
      '@type': 'Country',
      name: 'Cameroon'
    },
    knowsAbout: [
      'Physical security',
      'Fire prevention',
      'Event security',
      'Electronic surveillance',
      'Access control'
    ]
  };

  return (
    <html lang={locale} data-scroll-behavior="smooth">
      <body>
        <NextIntlClientProvider messages={messages}>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(structuredData).replace(/</g, '\\u003c')
            }}
          />
          <a href="#main-content" className="skip-link">
            {locale === 'fr' ? 'Aller au contenu principal' : 'Skip to main content'}
          </a>
          <Header locale={locale} />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
          <Footer locale={locale} />
          <WhatsAppButton locale={locale} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
