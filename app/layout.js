import * as React from 'react';
import './globals.css';
import Providers from './providers';
import CybranexBanner from '../components/CybranexBanner';

export const metadata = {
  title: 'Quantum Blockchain — Next Frontend',
  description: 'Quantum-resistant blockchain with modern, interactive UI.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <CybranexBanner />
          {children}
        </Providers>
      </body>
    </html>
  );
}

