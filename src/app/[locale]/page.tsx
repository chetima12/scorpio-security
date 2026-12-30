import Link from 'next/link';
import Image from 'next/image';
import type {Metadata} from 'next';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {createPageMetadata} from '@/lib/seo';
import OtherActivitiesSlider from '@/components/home/OtherActivitiesSlider';
import {notFound} from 'next/navigation';
import {routing} from '@/i18n/routing';
import {
  ShieldCheck,
  Flame,
  Users,
  Camera,
  ArrowRight,
  Clock3,
  Shield,
  Eye,
  LockKeyhole,
  CheckCircle2
} from 'lucide-react';

type Props = {
  params: Promise<{locale: string}>;
};

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {locale} = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const t = await getTranslations({
    locale,
    namespace: 'Metadata'
  });

  return createPageMetadata({
    locale: locale as 'fr' | 'en',
    page: 'home',
    title: t('title'),
    description: t('description')
  });
}

export default async function HomePage({params}: Props) {
  const {locale} = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const hero = await getTranslations('Hero');
  const trust = await getTranslations('Trust');
  const services = await getTranslations('Services');
  const otherActivities = await getTranslations('OtherActivities');
  const commitments = await getTranslations('Commitments');
  const coverage = await getTranslations('Coverage');
  const cta = await getTranslations('CTA');
  const serviceItems = [
    {icon: ShieldCheck, title: services('physical'), description: services('physicalDescription'), number: '01', image: '/images/services/01-surveillance-scorpio.jpg'},
    {icon: Flame, title: services('prevention'), description: services('preventionDescription'), number: '02', image: '/images/services/02-prevention-incendie-scorpio.jpg'},
    {icon: Users, title: services('events'), description: services('eventsDescription'), number: '03', image: '/images/services/03-protection-evenementielle-scorpio.jpg'},
    {icon: Camera, title: services('electronic'), description: services('electronicDescription'), number: '04', image: '/images/services/04-surveillance-electronique-scorpio.jpg'}
  ];

  const values = [
    {icon: Shield, label: commitments('professionalism')},
    {icon: Clock3, label: commitments('responsiveness')},
    {icon: Eye, label: commitments('discretion')},
    {icon: LockKeyhole, label: commitments('reliability')}
  ];

  return (
    <>
      <section className="hero">
        <div className="hero-background">
          <Image
            src="/images/services/01-surveillance-scorpio.jpg"
            alt={
              locale === 'fr'
                ? 'Agent de sécurité SCORPIO SARL en uniforme'
                : 'SCORPIO SARL security officer in uniform'
            }
            fill
            priority
            sizes="100vw"
            className="hero-background-image"
          />
        </div>
        <div className="hero-pattern" />
        <div className="container hero-content">
          <div className="hero-copy">
            <div className="eyebrow">
              <span />
              {hero('eyebrow')}
            </div>

            <h1>
              {hero('title')}
              <br />
              <span>{hero('titleAccent')}</span>
            </h1>

            <p className="hero-description">{hero('description')}</p>

            <div className="hero-buttons">
              <Link href={`/${locale}/services`} className="button button-primary">
                {hero('primaryAction')} <ArrowRight size={18} />
              </Link>
              <Link href={`/${locale}/contact`} className="button button-outline">
                {hero('secondaryAction')}
              </Link>
            </div>

            <div className="hero-availability">
              <CheckCircle2 size={17} />
              {hero('availability')}
            </div>
          </div>

        </div>

        <div className="hero-bottom-line">
          <span>01 — 04</span>
          <span>SECURITY • TRUST • EXCELLENCE</span>
        </div>
      </section>

      <section className="trust-section section-padding">
        <div className="container trust-content">
          <div className="section-label">{trust('title')}</div>
          <p>{trust('description')}</p>
        </div>
      </section>

      <section className="services-section section-padding" id="services">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="eyebrow dark-eyebrow">
                <span />
                {services('eyebrow')}
              </div>
              <h2>{services('title')}</h2>
            </div>
            <p>{services('description')}</p>
          </div>

          <div className="services-grid">
            {serviceItems.map(({icon: Icon, title, description, number, image}) => (
              <article className="service-card" key={number}>
                <Image
                  src={image}
                  alt={title}
                  width={764}
                  height={508}
                  className={`service-card-image ${image === "/images/services/01-surveillance-scorpio.jpg" ? "service-card-image-portrait" : ""}`}
                  sizes="(max-width: 768px) 100vw, 25vw"
                />
                <div className="service-card-top">
                  <span>{number}</span>
                  <Icon size={30} strokeWidth={1.5} />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <Link href={`/${locale}/services`} className="service-link">
                  {services('learnMore')} <ArrowRight size={17} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <OtherActivitiesSlider
        eyebrow={otherActivities('eyebrow')}
        title={otherActivities('title')}
        description={otherActivities('description')}
        previousLabel={otherActivities('previous')}
        nextLabel={otherActivities('next')}
        activities={[
          {
            name: otherActivities('btpTitle'),
            description: otherActivities('btpDescription'),
            image: '/images/activities/scorpio-btp.jpg',
            alt: otherActivities('btpTitle')
          },
          {
            name: otherActivities('sellTitle'),
            description: otherActivities('sellDescription'),
            image: '/images/activities/scorpio-sell.jpg',
            alt: otherActivities('sellTitle')
          },
          {
            name: otherActivities('formerTitle'),
            description: otherActivities('formerDescription'),
            image: '/images/activities/scorpio-former.jpg',
            alt: otherActivities('formerTitle')
          }
        ]}
      />

      <section className="commitments-section section-padding">
        <div className="container">
          <div className="commitments-heading">
            <div className="eyebrow">
              <span />
              {commitments('eyebrow')}
            </div>
            <h2>{commitments('title')}</h2>
          </div>

          <div className="commitments-grid">
            {values.map(({icon: Icon, label}) => (
              <div className="commitment-item" key={label}>
                <Icon size={29} strokeWidth={1.5} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="coverage-section section-padding">
        <div className="container">
          <div className="coverage-heading">
            <div className="eyebrow">
              <span />
              {coverage('eyebrow')}
            </div>
            <h2>{coverage('title')}</h2>
            <p>{coverage('description')}</p>
          </div>

          <div className="coverage-grid">
            <article className="coverage-card">
              <span className="coverage-number">01</span>
              <h3>Douala</h3>
              <p>{coverage('douala')}</p>
            </article>

            <article className="coverage-card">
              <span className="coverage-number">02</span>
              <h3>Kribi</h3>
              <p>{coverage('kribi')}</p>
            </article>

            <article className="coverage-card">
              <span className="coverage-number">03</span>
              <h3>Yaoundé</h3>
              <p>{coverage('yaounde')}</p>
            </article>
          </div>

          <p className="coverage-availability">
            {coverage('availability')}
          </p>
        </div>
      </section>

      <section className="cta-section section-padding">
        <div className="container cta-content">
          <div>
            <div className="eyebrow">
              <span />
              SCORPIO SARL
            </div>
            <h2>{cta('title')}</h2>
            <p>{cta('description')}</p>
          </div>
          <Link href={`/${locale}/contact`} className="button button-white">
            {cta('action')} <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
