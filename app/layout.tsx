import type { Metadata } from 'next';
import './globals.css';
import { Inter, Bebas_Neue, Orbitron, Outfit } from 'next/font/google';
import React from 'react';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const bebas = Bebas_Neue({ weight: '400', subsets: ['latin'], variable: '--font-bebas' });
const orbitron = Orbitron({ subsets: ['latin'], variable: '--font-orbitron' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export const metadata: Metadata = {
  title: 'OnePlus Clock Widget - Extreme Customization',
  description: 'Create and export a highly customizable OnePlus-style clock widget.',
  manifest: '/manifest.webmanifest'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${bebas.variable} ${orbitron.variable} ${outfit.variable}`}>
        {children}
      </body>
    </html>
  );
}
