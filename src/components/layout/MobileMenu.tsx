'use client';

import {useRef} from 'react';
import Link from 'next/link';
import {Menu, X, ArrowRight} from 'lucide-react';

type Props = {
  links: {href: string; label: string}[];
  quoteLabel: string;
  locale: 'fr' | 'en';
};

export default function MobileMenu({links, quoteLabel, locale}: Props) {
  const menuRef = useRef<HTMLDetailsElement>(null);

  function closeMenu() {
    menuRef.current?.removeAttribute('open');
  }

  return (
    <details className="mobile-menu" ref={menuRef}>
      <summary className="mobile-menu-toggle">
        <Menu className="menu-icon" size={24} aria-hidden="true" />
        <X className="close-icon" size={24} aria-hidden="true" />
        <span className="sr-only">
          {locale === 'fr' ? 'Menu de navigation' : 'Navigation menu'}
        </span>
      </summary>

      <nav className="mobile-navigation-inner" aria-label="Mobile navigation">
        {links.map((link) => (
          <Link key={link.href} href={link.href} onClick={closeMenu}>
            {link.label}
          </Link>
        ))}

        <Link
          href={`/${locale}/contact`}
          className="button button-primary mobile-quote"
          onClick={closeMenu}
        >
          {quoteLabel}
          <ArrowRight size={17} />
        </Link>
      </nav>
    </details>
  );
}
