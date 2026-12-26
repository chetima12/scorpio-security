import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  ShoppingBag,
  CalendarDays,
  Cctv,
  Flame,
  Dog,
  CheckCircle2
} from 'lucide-react';

type ProjectSection = {
  title: string;
  description: string;
  tag: string;
};

export type ProjectsMessages = {
  eyebrow: string;
  title: string;
  intro: string;
  home: string;
  breadcrumb: string;
  overviewEyebrow: string;
  overviewTitle: string;
  overviewDescription: string;
  commercial: ProjectSection;
  retail: ProjectSection;
  events: ProjectSection;
  electronic: ProjectSection;
  prevention: ProjectSection;
  canine: ProjectSection;
  approachEyebrow: string;
  approachTitle: string;
  approachDescription: string;
  stepOne: string;
  stepTwo: string;
  stepThree: string;
  ctaEyebrow: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaButton: string;
};

type Props = {
  locale: 'fr' | 'en';
  messages: ProjectsMessages;
};

const sectors = [
  {key: 'commercial', icon: Building2, number: '01', color: 'blue'},
  {key: 'retail', icon: ShoppingBag, number: '02', color: 'red'},
  {key: 'events', icon: CalendarDays, number: '03', color: 'blue'},
  {key: 'electronic', icon: Cctv, number: '04', color: 'red'},
  {key: 'prevention', icon: Flame, number: '05', color: 'blue'},
  {key: 'canine', icon: Dog, number: '06', color: 'red'}
] as const;

export default function ProjectsPage({locale, messages: t}: Props) {
  return (
    <>
      <section className="projects-hero">
        <div className="container projects-hero-content">
          <span className="eyebrow">{t.eyebrow}</span>
          <h1>{t.title}</h1>
          <p>{t.intro}</p>

          <div className="projects-breadcrumb">
            <Link href={`/${locale}`}>{t.home}</Link>
            <span>/</span>
            <span>{t.breadcrumb}</span>
          </div>
        </div>
      </section>

      <section className="projects-overview section-padding">
        <div className="container">
          <div className="section-heading projects-heading">
            <div className="projects-heading-title">
              <span className="eyebrow">{t.overviewEyebrow}</span>
              <h2>{t.overviewTitle}</h2>
            </div>

            <p>{t.overviewDescription}</p>
          </div>

          <div className="projects-grid">
            {sectors.map(({key, icon: Icon, number, color}) => (
              <article className="project-sector-card" key={key}>
                <div className="project-sector-top">
                  <span className="project-sector-number">{number}</span>
                  <div className={`project-sector-icon ${color}`}>
                    <Icon size={30} strokeWidth={1.7} />
                  </div>
                </div>

                <span className="project-sector-tag">{t[key].tag}</span>
                <h3>{t[key].title}</h3>
                <p>{t[key].description}</p>

                <div className="project-sector-footer">
                  <ShieldMark />
                  <span>SCORPIO SARL</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="projects-approach section-padding">
        <div className="container projects-approach-grid">
          <div className="projects-approach-visual">
            <div className="projects-visual-circle">
              <div className="projects-visual-inner">
                <ShieldMark large />
                <strong>SCORPIO</strong>
                <span>SECURITY & PROTECTION</span>
              </div>
            </div>
            <div className="projects-visual-decoration" />
          </div>

          <div className="projects-approach-content">
            <span className="eyebrow">{t.approachEyebrow}</span>
            <h2>{t.approachTitle}</h2>
            <p>{t.approachDescription}</p>

            <ul>
              {(['stepOne', 'stepTwo', 'stepThree'] as const).map((step) => (
                <li key={step}>
                  <CheckCircle2 size={21} />
                  <span>{t[step]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="projects-cta section-padding">
        <div className="container projects-cta-inner">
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

function ShieldMark({large = false}: {large?: boolean}) {
  return (
    <svg
      width={large ? 68 : 22}
      height={large ? 68 : 22}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 2L20 5V11C20 16 16.5 20 12 22C7.5 20 4 16 4 11V5L12 2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 12L10.8 14.3L15.8 9.3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
