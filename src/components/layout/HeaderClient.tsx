'use client';

import Image from 'next/image';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useState} from 'react';
import {Menu, X, ArrowRight} from 'lucide-react';

type Props = {
  locale: 'fr' | 'en';
  labels: {
    home: string;
    about: string;
    services: string;
    projects: string;
    contact: string;
    quote: string;
  };
};

export default function HeaderClient({locale, labels}: Props) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    {href: `/${locale}`, label: labels.home},
    {href: `/${locale}/${locale === 'fr' ? 'a-propos' : 'about'}`, label: labels.about},
    {href: `/${locale}/services`, label: labels.services},
    {href: `/${locale}/${locale === 'fr' ? 'realisations' : 'projects'}`, label: labels.projects},
    {href: `/${locale}/contact`, label: labels.contact}
  ];

  const isActive = (href: string) =>
    href === `/${locale}`
      ? pathname === href
      : pathname === href || pathname.startsWith(`${href}/`);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href={`/${locale}`} className="brand" onClick={closeMenu}>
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
            <Link
              key={link.href}
              href={link.href}
              className={isActive(link.href) ? 'active' : ''}
              aria-current={isActive(link.href) ? 'page' : undefined}
            >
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
            {labels.quote}
            <ArrowRight size={15} />
          </Link>

          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={
              locale === 'fr'
                ? menuOpen
                  ? 'Fermer le menu de navigation'
                  : 'Ouvrir le menu de navigation'
                : menuOpen
                  ? 'Close navigation menu'
                  : 'Open navigation menu'
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        className={`mobile-navigation ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav className="container mobile-navigation-inner" aria-label="Mobile navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={isActive(link.href) ? 'active' : ''}
              aria-current={isActive(link.href) ? 'page' : undefined}
              tabIndex={menuOpen ? 0 : -1}
              onClick={closeMenu}
            >
              {link.label}
            </Link>
          ))}

          <Link
            href={`/${locale}/contact`}
            className="button button-primary mobile-quote"
            tabIndex={menuOpen ? 0 : -1}
            onClick={closeMenu}
          >
            {labels.quote}
            <ArrowRight size={17} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
