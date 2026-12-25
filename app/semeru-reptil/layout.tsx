import { Fredoka, Plus_Jakarta_Sans } from 'next/font/google';
import type { Metadata, Viewport } from 'next';
import { preconnect } from 'react-dom';
import { brandIcons } from '@/components/branding/brand-assets';
import './design-tokens.css';

export const metadata: Metadata = {
  icons: {
    icon: { url: brandIcons.light, type: 'image/png', sizes: '64x64' },
    shortcut: brandIcons.light,
    apple: { url: brandIcons.apple, type: 'image/png', sizes: '180x180' },
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#07160E',
};

const display = Fredoka({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  display: 'swap',
  variable: '--font-semeru-display',
});

const ui = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-semeru-ui',
});

export default function SemeruReptilLayout({ children }: { children: React.ReactNode }) {
  preconnect('https://cdn-bz-op.fotoshare.co', { crossOrigin: 'anonymous' });
  preconnect('https://cdn-bz.fotoshare.co', { crossOrigin: 'anonymous' });
  return <div className={`${display.variable} ${ui.variable}`}>{children}</div>;
}
