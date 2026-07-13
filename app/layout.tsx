import './globals.css';
import type { Metadata } from 'next';
import localFont from 'next/font/local';

const inter = localFont({
  src: './fonts/Inter-Variable.ttf',
  variable: '--font-inter',
  display: 'swap',
  weight: '100 900',
});
const archivoBlack = localFont({
  src: './fonts/ArchivoBlack-Regular.ttf',
  variable: '--font-archivo',
  display: 'swap',
  weight: '400',
});
const jetbrainsMono = localFont({
  src: './fonts/JetBrainsMono-Variable.ttf',
  variable: '--font-jetbrains',
  display: 'swap',
  weight: '100 800',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://psychoengineer.vercel.app'),
  title: 'LTIMindtree Training Q&A Masterclass — Psycho Engineer',
  description:
    'A live, detailed Q&A session on LTIMindtree training — what to expect, how to clear it, and the resources to actually prepare with.',
  keywords: [
    'LTIMindtree training',
    'training structure',
    'evaluation criteria',
    'certification resource pack',
    'Indian engineering freshers',
  ],
  openGraph: {
    title: 'LTIMindtree Training Q&A Masterclass — Psycho Engineer',
    description: 'A live, detailed Q&A on LTIMindtree training.',
    type: 'website',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0D0D0F',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${archivoBlack.variable} ${jetbrainsMono.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
