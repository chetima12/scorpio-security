import Link from 'next/link';
import {
  ShieldCheck,
  Eye,
  Handshake,
  MapPin,
  ArrowRight,
  Target,
  Heart
} from 'lucide-react';
import {getTranslations} from 'next-intl/server';

type Props = {
  locale: 'fr' | 'en';
};

const values = [
  {key: 'integrity', icon: ShieldCheck},
  {key: 'vigilance', icon: Eye},
  {key: 'commitment', icon: Handshake},
  {key: 'respect', icon: Heart}
] as const;

const locations = ['douala', 'kribi', 'yaounde'] as const;

export default async function AboutPage({locale}: Props) {
  const t = await getTranslations({locale, namespace: 'AboutPage'});

  return (
    <>
      <section className="about-hero">
        <div className="container about-hero-content">
          <span className="eyebrow">{t('eyebrow')}</span>
          <h1>{t('title')}</h1>
          <p>{t('intro')}</p>

          <div className="about-breadcrumb">
            <Link href={`/${locale}`}>{t('home')}</Link>
            <span>/</span>
            <span>{t('breadcrumb')}</span>
          </div>
        </div>
      </section>

      <section className="about-story section-padding">
        <div className="container about-story-grid">
          <div className="about-story-visual">
            <div className="about-visual-main">
              <ShieldCheck size={76} strokeWidth={1.2} />
              <span>SCORPIO SARL</span>
              <small>SECURITY & PROTECTION</small>
            </div>
            <div className="about-visual-accent" />
          </div>

          <div className="about-story-content">
            <span className="eyebrow">{t('storyEyebrow')}</span>
            <h2>{t('storyTitle')}</h2>
            <p>{t('storyParagraphOne')}</p>
            <p>{t('storyParagraphTwo')}</p>

            <div className="about-mission">
              <div className="about-mission-icon">
                <Target size={24} />
              </div>
              <div>
                <h3>{t('missionTitle')}</h3>
                <p>{t('missionDescription')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-values section-padding">
        <div className="container">
          <div className="section-heading about-heading">
            <div className="about-heading-title">
              <span className="eyebrow">{t('valuesEyebrow')}</span>
              <h2>{t('valuesTitle')}</h2>
            </div>

            <p>{t('valuesDescription')}</p>
          </div>

          <div className="about-values-grid">
            {values.map(({key, icon: Icon}) => (
              <article className="about-value-card" key={key}>
                <div className="about-value-icon">
                  <Icon size={27} strokeWidth={1.7} />
                </div>
                <h3>{t(`values.${key}.title`)}</h3>
                <p>{t(`values.${key}.description`)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-locations section-padding">
        <div className="container">
          <div className="about-locations-heading">
            <div>
              <span className="eyebrow">{t('locationsEyebrow')}</span>
              <h2>{t('locationsTitle')}</h2>
              <p>{t('locationsDescription')}</p>
            </div>
          </div>

          <div className="about-locations-grid">
            {locations.map((location) => (
              <article className="about-location-card" key={location}>
                <MapPin size={24} />
                <h3>{t(`locations.${location}.city`)}</h3>
                <p>{t(`locations.${location}.area`)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about-cta section-padding">
        <div className="container about-cta-inner">
          <div>
            <span className="eyebrow">{t('ctaEyebrow')}</span>
            <h2>{t('ctaTitle')}</h2>
            <p>{t('ctaDescription')}</p>
          </div>

          <Link href={`/${locale}/contact`} className="button button-primary">
            {t('ctaButton')}
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
