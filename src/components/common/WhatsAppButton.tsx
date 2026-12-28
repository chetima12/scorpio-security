
import {SiWhatsapp} from 'react-icons/si';

type Props = {
  locale: string;
};

export default function WhatsAppButton({locale}: Props) {
  const message =
    locale === 'fr'
      ? 'Bonjour SCORPIO SARL, je souhaite obtenir des renseignements sur vos services de sécurité et de protection.'
      : 'Hello SCORPIO SARL, I would like to get information about your security and protection services.';

  const whatsappUrl = `https://wa.me/237694501075?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      className="whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        locale === 'fr'
          ? 'Contacter SCORPIO SARL sur WhatsApp'
          : 'Contact SCORPIO SARL on WhatsApp'
      }
      title={
        locale === 'fr'
          ? 'WhatsApp SCORPIO SARL'
          : 'SCORPIO SARL WhatsApp'
      }
    >
      <SiWhatsapp size={27} aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}

