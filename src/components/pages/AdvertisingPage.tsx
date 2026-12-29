import Image from 'next/image';
import Link from 'next/link';
import {ArrowRight, ExternalLink, Image as ImageIcon} from 'lucide-react';

export type AdvertisingMessages = {
  eyebrow: string;
  title: string;
  intro: string;
  home: string;
  breadcrumb: string;
  galleryTitle: string;
  galleryDescription: string;
  images: {
    title: string;
    description: string;
    alt: string;
  }[];
  ctaTitle: string;
  ctaDescription: string;
  ctaButton: string;
};

type Props = {
  locale: 'fr' | 'en';
  messages: AdvertisingMessages;
};

const imagePaths = [
  '/images/advertising/securite-integree.jpg',
  '/images/advertising/agent-securite.jpg',
  '/images/advertising/presentation-scorpio.jpg',
  '/images/advertising/agent-surveillance-scorpio-publicitaire.webp'
];

export default function AdvertisingPage({locale, messages: t}: Props) {
  return (
    <>
      <section className="advertising-hero">
        <div className="container advertising-hero-content">
          <span className="eyebrow">{t.eyebrow}</span>
          <h1>{t.title}</h1>
          <p>{t.intro}</p>

          <div className="advertising-breadcrumb">
            <Link href={`/${locale}`}>{t.home}</Link>
            <span>/</span>
            <span>{t.breadcrumb}</span>
          </div>
        </div>
      </section>

      <section className="advertising-gallery section-padding">
        <div className="container">
          <div className="section-heading advertising-heading">
            <div>
              <span className="eyebrow">{t.eyebrow}</span>
              <h2>{t.galleryTitle}</h2>
            </div>
            <p>{t.galleryDescription}</p>
          </div>

          <div className="advertising-grid">
            {t.images.map((item, index) => (
              <article className="advertising-card" key={imagePaths[index]}>
                <a
                  className="advertising-image-link"
                  href={imagePaths[index]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.title} — ${locale === 'fr' ? 'Ouvrir l’image en grand' : 'Open image in full size'}`}
                >
                  <div className="advertising-image" style={{position: 'relative'}}>
                    <Image
                      src={imagePaths[index]}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    />
                    <span className="advertising-image-action">
                      <ExternalLink size={17} />
                    </span>
                  </div>
                </a>

                <div className="advertising-card-content">
                  <span className="advertising-card-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="advertising-cta section-padding">
        <div className="container advertising-cta-inner">
          <div>
            <span className="eyebrow">
              <ImageIcon size={15} />
              SCORPIO SARL
            </span>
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
