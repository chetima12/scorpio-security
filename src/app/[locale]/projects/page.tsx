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

  if (locale !== 'en') notFound();

  const t = await getTranslations({locale: 'en', namespace: 'ProjectsPage'});

  return createPageMetadata({
    page: 'projects',
    locale: 'en',
    title: t('metaTitle'),
    description: t('metaDescription')
  });
}

export default async function EnglishProjectsRoute({params}: Props) {
  const {locale} = await params;

  if (locale !== 'en') notFound();

  setRequestLocale('en');
  const messages = await getMessages({locale: 'en'});

  return (
    <ProjectsPage
      locale="en"
      messages={messages.ProjectsPage as ProjectsMessages}
    />
  );
}
