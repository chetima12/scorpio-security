import type {Metadata} from 'next';
import {createPageMetadata} from '@/lib/seo';
import {getMessages, getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import ProjectsPage, {type ProjectsMessages} from '@/components/pages/ProjectsPage';

type Props = {
  params: Promise<{locale: string}>;
};

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {locale} = await params;

  if (locale !== 'fr') notFound();

  const t = await getTranslations({locale: 'fr', namespace: 'ProjectsPage'});

  return createPageMetadata({
    page: 'projects',
    locale: 'fr',
    title: t('metaTitle'),
    description: t('metaDescription')
  });
}

export default async function FrenchProjectsRoute({params}: Props) {
  const {locale} = await params;

  if (locale !== 'fr') notFound();

  setRequestLocale('fr');
  const messages = await getMessages({locale: 'fr'});

  return (
    <ProjectsPage
      locale="fr"
      messages={messages.ProjectsPage as ProjectsMessages}
    />
  );
}
