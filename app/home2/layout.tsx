import type { Metadata } from 'next';
import { DM_Sans, Instrument_Serif } from 'next/font/google';
import { brandIcons } from '@/components/branding/brand-assets';
import { siteUrl } from '@/lib/event-site';
import './home2.css';

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-h2-serif',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-h2-sans',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Komukuna Booth — Maison Crème | Photobooth & Videobooth 360° Jombang & Mojokerto',
  description:
    'Studio photobooth cetak 15 detik unlimited dan videobooth 360° untuk wedding, wisuda, corporate gathering, dan acara spesial di Jombang & Mojokerto.',
  icons: {
    icon: { url: brandIcons.light, type: 'image/png', sizes: '64x64' },
    shortcut: brandIcons.light,
    apple: { url: brandIcons.apple, type: 'image/png', sizes: '180x180' },
  },
};

export default function Home2Layout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`home2-root ${instrumentSerif.variable} ${dmSans.variable} min-h-screen bg-[#F6F2EA] text-[#1C1917] antialiased selection:bg-[#8E244D] selection:text-[#FDFBF7]`}
    >
      {children}
    </div>
  );
}
