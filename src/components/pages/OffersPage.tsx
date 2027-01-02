import Link from 'next/link';
import {
  ArrowRight,
  ShieldCheck,
  Shield,
  UserRound,
  CalendarDays,
  Cctv,
  Flame,
  Siren,
  CheckCircle2,
  Clock3,
  FileText
} from 'lucide-react';

type Price = {
  label: string;
  amount: string;
  note?: string;
};

type Offer = {
  title: string;
  description: string;
  unit: string;
  prices: Price[];
  features: string[];
  icon: 'security' | 'intervention' | 'protection' | 'events' | 'cctv' | 'fire' | 'alarm' | 'supervision';
};

export type OffersMessages = {
  eyebrow: string;
  title: string;
  intro: string;
  home: string;
  breadcrumb: string;
  noticeTitle: string;
  noticeDescription: string;
  overviewEyebrow: string;
  overviewTitle: string;
  overviewDescription: string;
  monthly: string;
  perMission: string;
  onQuote: string;
  dayShift: string;
  nightShift: string;
  featuresTitle: string;
  priceNegotiation: string;
  offers: Offer[];
  conditionsEyebrow: string;
  conditionsTitle: string;
  conditions: string[];
  ctaEyebrow: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaButton: string;
};

type Props = {
  locale: 'fr' | 'en';
  messages: OffersMessages;
};

const icons = {
  security: ShieldCheck,
  intervention: Shield,
  protection: UserRound,
  events: CalendarDays,
  cctv: Cctv,
  fire: Flame,
  alarm: Siren,
  supervision: FileText
};

export default function OffersPage({locale, messages: t}: Props) {
  return (
    <>
      <section className="offers-hero">
        <div className="container offers-hero-content">
          <span className="eyebrow">{t.eyebrow}</span>
          <h1>{t.title}</h1>
          <p>{t.intro}</p>

          <div className="offers-breadcrumb">
            <Link href={`/${locale}`}>{t.home}</Link>
            <span>/</span>
            <span>{t.breadcrumb}</span>
          </div>
        </div>
      </section>

      <section className="offers-notice section-padding">
        <div className="container">
          <div className="offers-notice-card">
            <div className="offers-notice-icon">
              <FileText size={27} />
            </div>
            <div>
              <h2>{t.noticeTitle}</h2>
              <p>{t.noticeDescription}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="offers-overview section-padding">
        <div className="container">
          <div className="section-heading offers-heading">
            <div>
              <span className="eyebrow">{t.overviewEyebrow}</span>
              <h2>{t.overviewTitle}</h2>
            </div>
            <p>{t.overviewDescription}</p>
          </div>

          <div className="offers-grid">
            {t.offers.map((offer, index) => {
              const Icon = icons[offer.icon];

              return (
                <article className="offer-card" key={offer.icon}>
                  <div className="offer-card-top">
                    <span className="offer-number">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="offer-icon">
                      <Icon size={28} strokeWidth={1.7} />
                    </div>
                  </div>

                  <h3>{offer.title}</h3>
                  <p className="offer-description">{offer.description}</p>

                  <div className="offer-unit">
                    <Clock3 size={16} />
                    <span>{offer.unit}</span>
                  </div>

                  <div className="offer-prices">
                    {offer.prices.map((price) => (
                      <div className="offer-price-row" key={price.label}>
                        <span>{price.label}</span>
                        <strong>{price.amount}</strong>
                        {price.note && <small>{price.note}</small>}
                      </div>
                    ))}
                  </div>

                  <div className="offer-features">
                    <h4>{t.featuresTitle}</h4>
                    <ul>
                      {offer.features.map((feature) => (
                        <li key={feature}>
                          <CheckCircle2 size={16} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="offers-negotiation">
            {t.priceNegotiation}
          </p>
        </div>
      </section>

      <section className="offers-conditions section-padding">
        <div className="container offers-conditions-inner">
          <div>
            <span className="eyebrow">{t.conditionsEyebrow}</span>
            <h2>{t.conditionsTitle}</h2>
          </div>

          <ul>
            {t.conditions.map((condition) => (
              <li key={condition}>
                <CheckCircle2 size={19} />
                <span>{condition}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="offers-cta section-padding">
        <div className="container offers-cta-inner">
          <div>
            <span className="eyebrow">{t.ctaEyebrow}</span>
            <h2>{t.ctaTitle}</h2>
            <p>{t.ctaDescription}</p>
          </div>

          <Link href={`/${locale}/contact`} className="button button-primary">
            {t.ctaButton}
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}

