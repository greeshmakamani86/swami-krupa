import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { Playfair_Display, Inter } from 'next/font/google';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';

const playfair = Playfair_Display({ subsets: ['latin'], weight: ['400', '500', '600', '700'] });
const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700'] });

export const metadata: Metadata = {
  title: 'Swami Krupa Wood Works',
  description: 'Premium custom carpentry and woodworking services in Jarkala Mundli. Crafted furniture, doors, windows, interiors, kitchens, and restoration.',
  metadataBase: new URL('https://swamikrupa-woodworks.vercel.app'),
  openGraph: {
    title: 'Swami Krupa Wood Works',
    description: 'Premium custom carpentry and woodworking services in Jarkala Mundli.',
    url: 'https://swamikrupa-woodworks.vercel.app',
    siteName: 'Swami Krupa Wood Works',
    type: 'website'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${playfair.className} ${inter.className}`}>
      <body className="bg-sand text-charcoal">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
