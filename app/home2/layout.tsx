import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { brandIcons } from '@/components/branding/brand-assets';
import { siteUrl } from '@/lib/event-site';
import './home2.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-h2-sans',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Komukuna Booth — Gallery Atelier | Photobooth & Videobooth 360° Jombang & Mojokerto',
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
      className={`home2-root ${jakarta.variable} min-h-screen bg-[#FAF9FC] text-[#14121A] antialiased selection:bg-[#E85C90] selection:text-white`}
    >
      {children}
    </div>
  );
}
