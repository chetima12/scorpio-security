import HeaderClient from './HeaderClient';

type Props = {
  locale: 'fr' | 'en';
};

export default function Header({locale}: Props) {
  return <HeaderClient locale={locale} />;
}
