import Image from 'next/image';
import Link from 'next/link';
import {getTranslations} from 'next-intl/server';
import {Mail, Phone} from 'lucide-react';

type Props = { locale: 'fr' | 'en' };

export default async function Footer({locale}: Props) {
  const t = await getTranslations({locale, namespace: 'Footer'});
  const nav = await getTranslations({locale, namespace: 'Navigation'});
  const services = await getTranslations({locale, namespace: 'Services'});

  const links = [
    {href: `/${locale}`, label: nav('home')},
    {href: `/${locale}/${locale === 'fr' ? 'a-propos' : 'about'}`, label: nav('about')},
    {href: `/${locale}/services`, label: nav('services')},
    {href: `/${locale}/${locale === 'fr' ? 'realisations' : 'projects'}`, label: nav('projects')},
    {href: `/${locale}/${locale === 'fr' ? 'offres' : 'offers'}`, label: locale === 'fr' ? 'Offres & Tarifs' : 'Offers & Pricing'},
    {href: `/${locale}/${locale === 'fr' ? 'espace-publicitaire' : 'advertising-space'}`, label: locale === 'fr' ? 'Espace publicitaire' : 'Advertising Space'},
    {href: `/${locale}/contact`, label: nav('contact')}
  ];

  const expertise = [
    services('physical'),
    services('prevention'),
    services('events'),
    services('electronic')
  ];

  const locations = locale === 'fr'
    ? ['Douala — Zone industrielle', 'Kribi — Mpangou', 'Yaoundé — Olombé']
    : ['Douala — Industrial Zone', 'Kribi — Mpangou', 'Yaoundé — Olombé'];

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href={`/${locale}`} className="footer-brand-lockup">
            <Image
              src="/logo/scorpio-logo.webp"
              alt="SCORPIO SARL"
              width={62}
              height={62}
              className="footer-brand-logo"
            />
            <span className="footer-brand-name">
              SCORPIO <strong>SARL</strong>
              <small>SECURITY & PROTECTION</small>
            </span>
          </Link>
          <p>{t('description')}</p>
          <span className="footer-availability">
            <span className="availability-dot" />
            {locale === 'fr' ? 'Disponibilité 24h/24 — 7j/7' : 'Available 24/7'}
          </span>
        </div>

        <div className="footer-column">
          <h3>{t('navigation')}</h3>
          <nav aria-label={t('navigation')}>
            {links.map((link) => (
              <Link key={link.href} href={link.href}>{link.label}</Link>
            ))}
          </nav>
        </div>

        <div className="footer-column">
          <h3>{locale === 'fr' ? 'Nos expertises' : 'Our expertise'}</h3>
          <nav aria-label={locale === 'fr' ? 'Domaines d’expertise' : 'Areas of expertise'}>
            {expertise.map((service) => (
              <Link key={service} href={`/${locale}/services`}>{service}</Link>
            ))}
          </nav>
        </div>

        <div className="footer-column footer-contact">
          <h3>{t('contact')}</h3>
          <a href="tel:+237682509030" className="footer-contact-link">
            <Phone size={16} aria-hidden="true" />
            <span>+237 682 509 030</span>
          </a>

          <a href="tel:+237690408319" className="footer-contact-link">
            <Phone size={16} aria-hidden="true" />
            <span>+237 690 408 319</span>
          </a>

          <a href="mailto:charlybipounddamb@yahoo.fr" className="footer-contact-link">
            <Mail size={16} aria-hidden="true" />
            <span>charlybipounddamb@yahoo.fr</span>
          </a>

          <a href="mailto:scorpiosarl44@gmail.com" className="footer-contact-link">
            <Mail size={16} aria-hidden="true" />
            <span>scorpiosarl44@gmail.com</span>
          </a>

          <h3 className="footer-locations-title">
            {locale === 'fr' ? 'Nos implantations' : 'Our locations'}
          </h3>
          <ul>
            {locations.map((location) => <li key={location}>{location}</li>)}
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© 2026 SCORPIO SARL. {t('copyright')}</p>
        <span>{locale === 'fr' ? 'Sécurité · Surveillance · Protection' : 'Security · Surveillance · Protection'}</span>
      </div>
    </footer>
  );
}
