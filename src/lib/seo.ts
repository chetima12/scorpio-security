import type {Metadata} from 'next';

type PageKey = 'home' | 'about' | 'services' | 'contact' | 'projects' | 'offers' | 'advertising';

type SeoOptions = {
  locale: 'fr' | 'en';
  page: PageKey;
  title: string;
  description: string;
};

const pagePaths: Record<PageKey, {fr: string; en: string}> = {
  home: {
    fr: '/fr',
    en: '/en'
  },
  about: {
    fr: '/fr/a-propos',
    en: '/en/about'
  },
  services: {
    fr: '/fr/services',
    en: '/en/services'
  },
  contact: {
    fr: '/fr/contact',
    en: '/en/contact'
  },
  projects: {
    fr: '/fr/realisations',
    en: '/en/projects'
  },
  offers: {
    fr: '/fr/offres',
    en: '/en/offers'
  },
  advertising: {
    fr: '/fr/espace-publicitaire',
    en: '/en/advertising-space'
  }
};

export function createPageMetadata({
  locale,
  page,
  title,
  description
}: SeoOptions): Metadata {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  let metadataBase: URL | undefined;

  if (siteUrl) {
    try {
      const url = new URL(siteUrl);

      if (url.protocol === 'https:' || url.protocol === 'http:') {
        metadataBase = url;
      }
    } catch {
      console.warn('NEXT_PUBLIC_SITE_URL is not a valid URL.');
    }
  }

  const image = '/og/scorpio-security-og.jpg';
  const paths = pagePaths[page];

  const languages = metadataBase
    ? {
        fr: new URL(paths.fr, metadataBase).toString(),
        en: new URL(paths.en, metadataBase).toString(),
        'x-default': new URL(paths.fr, metadataBase).toString()
      }
    : undefined;

  return {
    ...(metadataBase ? {metadataBase} : {}),
    title,
    description,

    ...(metadataBase
      ? {
          alternates: {
            canonical: new URL(paths[locale], metadataBase).toString(),
            languages
          }
        }
      : {}),

    openGraph: {
      type: 'website',
      siteName: 'SCORPIO SARL',
      locale: locale === 'fr' ? 'fr_CM' : 'en_CM',
      alternateLocale: locale === 'fr' ? ['en_CM'] : ['fr_CM'],
      title,
      description,
      ...(metadataBase
        ? {
            images: [{
              url: image,
              width: 1200,
              height: 630,
              alt:
                locale === 'fr'
                  ? 'SCORPIO SARL - Sécurité, surveillance et protection au Cameroun'
                  : 'SCORPIO SARL - Security, surveillance and protection in Cameroon'
            }]
          }
        : {})
    },

    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(metadataBase ? {images: [image]} : {})
    }
  };
}
