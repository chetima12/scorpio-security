import type {Metadata} from 'next';
import {createPageMetadata} from '@/lib/seo';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  ShieldCheck,
  Flame,
  CalendarDays,
  Cctv,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import {routing} from '@/i18n/routing';

type Props = {
  params: Promise<{locale: string}>;
};

const services = [
  {
    key: 'physical',
    icon: ShieldCheck,
    image: '/images/services/01-surveillance-scorpio.jpg',
    number: '01',
    color: 'blue',
    items: ['guarding', 'access', 'stores', 'canine']
  },
  {
    key: 'prevention',
    icon: Flame,
    image: '/images/services/02-prevention-incendie-scorpio.jpg',
    number: '02',
    color: 'red',
    items: ['fire', 'alarms', 'verification', 'firstAid']
  },
  {
    key: 'events',
    icon: CalendarDays,
    image: '/images/services/03-protection-evenementielle-scorpio.jpg',
    number: '03',
    color: 'blue',
    items: ['events', 'bodyguard', 'vip']
  },
  {
    key: 'electronic',
    icon: Cctv,
    image: '/images/services/04-surveillance-electronique-scorpio.jpg',
    number: '04',
    color: 'red',
    items: ['cctv', 'monitoring']
  }
] as const;

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {locale} = await params;

  if (!hasLocale(routing.locales, locale)) notFound();

  const t = await getTranslations({locale, namespace: 'ServicesPage'});

  return createPageMetadata({
    page: 'services',
    locale: locale as 'fr' | 'en',
    title: t('metaTitle'),
    description: t('metaDescription')
  });
}

export default async function ServicesPage({params}: Props) {
  const {locale} = await params;

  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);

  const t = await getTranslations({locale, namespace: 'ServicesPage'});

  return (
    <>
      <section className="services-hero">
        <div className="container services-hero-content">
          <span className="eyebrow">{t('eyebrow')}</span>
          <h1>{t('title')}</h1>
          <p>{t('intro')}</p>
          <div className="services-breadcrumb">
            <Link href={`/${locale}`}>{t('home')}</Link>
            <span>/</span>
            <span>{t('breadcrumb')}</span>
          </div>
        </div>
      </section>

      <section className="services-overview section-padding">
        <div className="container">
          <div className="section-heading services-heading">
            <div className="services-heading-title">
              <span className="eyebrow">{t('overviewEyebrow')}</span>
              <h2>{t('overviewTitle')}</h2>
            </div>

            <p>{t('overviewDescription')}</p>
          </div>

          <div className="services-detail-grid">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article className="service-detail-card" key={service.key}>
                  <Image
                    src={service.image}
                    alt={t(`${service.key}.title`)}
                    width={764}
                    height={508}
                    className={`service-detail-image ${service.key === "physical" ? "service-detail-image-portrait" : ""}`}
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="service-detail-top">
                    <span className="service-number">{service.number}</span>
                    <div className={`service-detail-icon ${service.color}`}>
                      <Icon size={30} strokeWidth={1.7} />
                    </div>
                  </div>

                  <h3>{t(`${service.key}.title`)}</h3>
                  <p className="service-detail-description">
                    {t(`${service.key}.description`)}
                  </p>

                  <div className="service-detail-divider" />

                  <h4>{t('included')}</h4>
                  <ul>
                    {service.items.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={17} />
                        <span>{t(`${service.key}.items.${item}`)}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="services-commitment section-padding">
        <div className="container services-commitment-inner">
          <div>
            <span className="eyebrow">{t('commitmentEyebrow')}</span>
            <h2>{t('commitmentTitle')}</h2>
            <p>{t('commitmentDescription')}</p>
          </div>

          <Link href={`/${locale}/contact`} className="button button-primary">
            {t('quote')}
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
