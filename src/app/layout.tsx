import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SCORPIO SARL',
  description:
    'Sécurité, surveillance et protection professionnelle au Cameroun.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
