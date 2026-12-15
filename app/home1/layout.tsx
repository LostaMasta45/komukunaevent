import type { Metadata } from 'next';
import { Cormorant_Garamond, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { brandIcons } from '@/components/branding/brand-assets';
import { siteUrl } from '@/lib/event-site';
import './home1.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-h1-serif',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-h1-sans',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-h1-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Komukuna Booth — Atelier Noir | Photobooth & Videobooth 360° Jombang & Mojokerto',
  description:
    'Photobooth unlimited cetak 15 detik dan videobooth 360° premium untuk wedding, corporate gathering, wisuda, dan party di Jombang & Mojokerto.',
  icons: {
    icon: { url: brandIcons.dark, type: 'image/png', sizes: '64x64' },
    shortcut: brandIcons.dark,
    apple: { url: brandIcons.apple, type: 'image/png', sizes: '180x180' },
  },
};

export default function Home1Layout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`home1-root ${cormorant.variable} ${jakarta.variable} ${mono.variable} min-h-screen bg-[#09090B] text-[#F5F2EB] antialiased selection:bg-[#E85C90] selection:text-white`}
    >
      {children}
    </div>
  );
}
