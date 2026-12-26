import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SCORPIO SARL',
  description:
    'Sécurité, surveillance et protection professionnelle au Cameroun.',
  icons: {
    icon: '/icons/icon.png',
    shortcut: '/favicon.ico',
    apple: '/icons/apple-icon.png'
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
