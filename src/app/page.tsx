'use client';

import Link from 'next/link';
import { useEffect } from 'react';

export default function RootPage() {
  useEffect(() => {
    window.location.replace('/fr');
  }, []);

  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '16px',
        padding: '24px',
        fontFamily: 'Arial, sans-serif',
        textAlign: 'center',
      }}
    >
      <h1>SCORPIO SARL</h1>

      <p>Redirection vers le site officiel...</p>

      <Link href="/fr">Continuer vers le site</Link>

      <p>
        <Link href="/en">English version</Link>
      </p>
    </main>
  );
}
