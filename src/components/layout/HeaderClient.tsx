import Image from 'next/image';
import Link from 'next/link';
import {getTranslations} from 'next-intl/server';
import {Menu, X, ArrowRight} from 'lucide-react';

type Props = {
  locale: 'fr' | 'en';
};

export default async function HeaderClient({locale}: Props) {
  const t = await getTranslations({locale, namespace: 'Navigation'});

  const links = [
    {href: `/${locale}`, label: t('home')},
    {href: `/${locale}/${locale === 'fr' ? 'a-propos' : 'about'}`, label: t('about')},
    {href: `/${locale}/services`, label: t('services')},
    {href: `/${locale}/${locale === 'fr' ? 'realisations' : 'projects'}`, label: t('projects')},
    {href: `/${locale}/contact`, label: t('contact')}
  ];

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href={`/${locale}`} className="brand">
          <Image
            src="/logo/scorpio-logo.webp"
            alt="SCORPIO SARL"
            width={64}
            height={64}
            priority
            className="brand-logo"
          />
          <span className="brand-name">
            SCORPIO <strong>SARL</strong>
            <small>SECURITY & PROTECTION</small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <Link
            href={`/${locale === 'fr' ? 'en' : 'fr'}`}
            className="language-switch"
            aria-label="Change language"
          >
            {locale === 'fr' ? 'EN' : 'FR'}
          </Link>

          <Link href={`/${locale}/contact`} className="button button-primary header-cta">
            {t('quote')}
            <ArrowRight size={15} />
          </Link>

          <details className="mobile-menu">
            <summary className="mobile-menu-toggle">
              <Menu className="menu-icon" size={24} aria-hidden="true" />
              <X className="close-icon" size={24} aria-hidden="true" />
              <span className="sr-only">
                {locale === 'fr' ? 'Menu de navigation' : 'Navigation menu'}
              </span>
            </summary>

            <nav className="mobile-navigation-inner" aria-label="Mobile navigation">
              {links.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}

              <Link
                href={`/${locale}/contact`}
                className="button button-primary mobile-quote"
              >
                {t('quote')}
                <ArrowRight size={17} />
              </Link>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
