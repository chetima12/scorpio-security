'use client';

import {useState, type FormEvent} from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Mail,
  MapPin,
  Phone,
  MessageCircle,
  ShieldCheck,
  Send
} from 'lucide-react';

type Props = {
  locale: 'fr' | 'en';
  messages: {
    [key: string]: string;
  };
};

const locations = [
  {city: 'Douala', area: 'Zone industrielle'},
  {city: 'Kribi', area: 'Mpangou'},
  {city: 'Yaoundé', area: 'Olombé'}
];

const phoneNumbers = ['+237 682 509 030', '+237 694 50 10 75'];
const emailAddresses = ['scorpiosarl44@gmail.com', 'charlybipounddamb@yahoo.fr'];

export default function ContactPage({locale, messages: t}: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setError(t.required);
      return;
    }

    if (
      name.trim().length > 100 ||
      email.trim().length > 254 ||
      subject.trim().length > 150 ||
      message.trim().length > 3000
    ) {
      setError(
        locale === 'fr'
          ? 'Certains champs dépassent la longueur autorisée.'
          : 'Some fields exceed the allowed length.'
      );
      return;
    }

    setError('');

    const whatsappMessage = [
      locale === 'fr'
        ? 'Bonjour SCORPIO SARL,'
        : 'Hello SCORPIO SARL,',
      '',
      `${locale === 'fr' ? 'Nom' : 'Name'} : ${name.trim()}`,
      `E-mail : ${email.trim()}`,
      `${locale === 'fr' ? 'Objet' : 'Subject'} : ${subject.trim()}`,
      '',
      `${locale === 'fr' ? 'Message' : 'Message'} :`,
      message.trim()
    ].join('\n');

    const whatsappUrl = `https://wa.me/237694501075?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  }

  return (
    <>
      <section className="contact-hero">
        <div className="container contact-hero-content">
          <span className="eyebrow">{t.eyebrow}</span>
          <h1>{t.title}</h1>
          <p>{t.intro}</p>

          <div className="contact-breadcrumb">
            <Link href={`/${locale}`}>{t.home}</Link>
            <span>/</span>
            <span>{t.breadcrumb}</span>
          </div>
        </div>
      </section>

      <section className="contact-main section-padding">
        <div className="container contact-layout">
          <aside className="contact-information">
            <span className="eyebrow">{t.infoEyebrow}</span>
            <h2>{t.infoTitle}</h2>
            <p className="contact-info-description">{t.infoDescription}</p>

            <div className="contact-info-group">
              <div className="contact-info-icon">
                <Phone size={22} />
              </div>
              <div>
                <h3>{t.phoneTitle}</h3>
                {phoneNumbers.map((phone) => (
                  <a href={`tel:${phone.replaceAll(' ', '')}`} key={phone}>
                    {phone}
                  </a>
                ))}
              </div>
            </div>

            <div className="contact-info-group">
              <div className="contact-info-icon">
                <Mail size={22} />
              </div>
              <div>
                <h3>{t.emailTitle}</h3>
                {emailAddresses.map((emailAddress) => (
                  <a href={`mailto:${emailAddress}`} key={emailAddress}>
                    {emailAddress}
                  </a>
                ))}
              </div>
            </div>

            <div className="contact-locations">
              <h3>{t.locationsTitle}</h3>
              <p>{t.locationsDescription}</p>

              {locations.map((location) => (
                <div className="contact-location-item" key={location.city}>
                  <MapPin size={19} />
                  <div>
                    <strong>{location.city}</strong>
                    <span>{location.area}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="contact-availability">
              <ShieldCheck size={21} />
              <span>SCORPIO SARL — 24h/24, 7j/7</span>
            </div>
          </aside>

          <div className="contact-form-card">
            <div className="contact-form-heading">
              <span className="eyebrow">{t.formEyebrow}</span>
              <h2>{t.formTitle}</h2>
              <p>{t.formDescription}</p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="contact-field">
                <label htmlFor="contact-name">{t.nameLabel}</label>
                <input
                  id="contact-name"
                  type="text"
                  maxLength={100}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder={t.namePlaceholder}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">{t.emailLabel}</label>
                <input
                  id="contact-email"
                  type="email"
                  maxLength={254}
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder={t.emailPlaceholder}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">{t.subjectLabel}</label>
                <input
                  id="contact-subject"
                  type="text"
                  maxLength={150}
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                  placeholder={t.subjectPlaceholder}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">{t.messageLabel}</label>
                <textarea
                  id="contact-message"
                  maxLength={3000}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder={t.messagePlaceholder}
                  rows={5}
                  required
                />
              </div>

              {error && <p className="contact-form-error" role="alert">{error}</p>}

              <button type="submit" className="button button-primary contact-submit">
                <MessageCircle size={19} />
                {t.submit}
                <ArrowRight size={18} />
              </button>

              <p className="contact-form-note">
                <Send size={15} />
                {t.whatsappNote}
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
