import type {MetadataRoute} from 'next';

export const dynamic = 'force-static';

const pages = [
  {
    fr: '/fr',
    en: '/en'
  },
  {
    fr: '/fr/a-propos',
    en: '/en/about'
  },
  {
    fr: '/fr/services',
    en: '/en/services'
  },
  {
    fr: '/fr/contact',
    en: '/en/contact'
  },
  {
    fr: '/fr/realisations',
    en: '/en/projects'
  }
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  // Do not publish sitemap URLs until the public domain is configured.
  if (!siteUrl) {
    return [];
  }

  let baseUrl: URL;

  try {
    baseUrl = new URL(siteUrl);
  } catch {
    return [];
  }

  if (!['https:', 'http:'].includes(baseUrl.protocol)) {
    return [];
  }

  const entries: MetadataRoute.Sitemap = [];

  for (const page of pages) {
    const frenchUrl = new URL(page.fr, baseUrl).toString();
    const englishUrl = new URL(page.en, baseUrl).toString();

    const languages = {
      fr: frenchUrl,
      en: englishUrl,
      'x-default': frenchUrl
    };

    entries.push(
      {
        url: frenchUrl,
        alternates: {languages}
      },
      {
        url: englishUrl,
        alternates: {languages}
      }
    );
  }

  return entries;
}
