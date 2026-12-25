import { Bricolage_Grotesque, Fredoka, Plus_Jakarta_Sans } from 'next/font/google';
import type { Metadata, Viewport } from 'next';
import { preconnect, preload } from 'react-dom';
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
  weight: ['600', '700'],
  display: 'swap',
  variable: '--font-semeru-display',
});

const cta = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['700'],
  display: 'swap',
  variable: '--font-semeru-cta',
});

const ui = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  display: 'swap',
  variable: '--font-semeru-ui',
});

export default function SemeruReptilLayout({ children }: { children: React.ReactNode }) {
  preconnect('https://cdn-bz-op.fotoshare.co', { crossOrigin: 'anonymous' });
  preconnect('https://cdn-bz.fotoshare.co', { crossOrigin: 'anonymous' });

  // Preload the 4 tiny WebP welcome reptiles (~25-34 KB each) for instant first paint
  preload('/semeru-reptil/chameleon.webp', { as: 'image', type: 'image/webp', fetchPriority: 'high' });
  preload('/semeru-reptil/snake.webp', { as: 'image', type: 'image/webp', fetchPriority: 'high' });
  preload('/semeru-reptil/gecko.webp', { as: 'image', type: 'image/webp', fetchPriority: 'high' });
  preload('/semeru-reptil/dragon.webp', { as: 'image', type: 'image/webp', fetchPriority: 'high' });

  return <div className={`${display.variable} ${cta.variable} ${ui.variable}`}>{children}</div>;
}
