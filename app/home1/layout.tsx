import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { brandIcons } from '@/components/branding/brand-assets';
import { siteUrl } from '@/lib/event-site';
import './home1.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-h1-sans',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Komukuna Booth — Dark Studio | Photobooth & Videobooth 360° Jombang & Mojokerto',
  description:
    'Photobooth unlimited cetak 15 detik dan videobooth 360° profesional untuk wedding, corporate gathering, wisuda, dan party di Jombang & Mojokerto.',
  icons: {
    icon: { url: brandIcons.dark, type: 'image/png', sizes: '64x64' },
    shortcut: brandIcons.dark,
    apple: { url: brandIcons.apple, type: 'image/png', sizes: '180x180' },
  },
};

export default function Home1Layout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`home1-root ${jakarta.variable} min-h-screen bg-[#0F0F0F] text-[#F8F7FA] antialiased selection:bg-[#E85C90] selection:text-white`}
    >
      {children}
    </div>
  );
}
