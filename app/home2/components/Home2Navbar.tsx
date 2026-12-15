'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Menu, X } from 'lucide-react';
import Image from '@/components/OptimizedImage';
import HomeBookingTrigger from '@/components/home-shared/HomeBookingTrigger';
import { HOME2_COPY } from '@/lib/homepage-data';

const NAV_LINKS = [
  { href: '#galeri', label: 'Galeri' },
  { href: '#kualitas', label: 'Kualitas' },
  { href: '#layanan', label: 'Layanan' },
  { href: '#harga', label: 'Harga' },
  { href: '#proses', label: 'Cara Pesan' },
];

export default function Home2Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5DFEE] bg-[#FAF9FC]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-8">
        <Link href="/home2" className="flex min-w-0 items-center gap-3">
          <Image
            src="/brand/komukuna-dark.png"
            alt="Komukuna Booth"
            width={122}
            height={34}
            className="h-7 w-auto object-contain sm:h-8"
            priority
          />
          <span className="hidden border-l border-[#E5DFEE] pl-3 text-xs font-medium text-[#5B5568] md:inline">
            Jombang · Mojokerto
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigasi Atelier Lookbook">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#5B5568] transition-colors hover:text-[#5D2E8E]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <HomeBookingTrigger className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#5D2E8E] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#E85C90] sm:px-5 sm:text-sm">
            <span>{HOME2_COPY.navCta}</span>
            <ArrowRight size={14} />
          </HomeBookingTrigger>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Tutup navigasi' : 'Buka navigasi'}
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E5DFEE] bg-white text-[#14121A] lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-[#E5DFEE] bg-white px-4 py-3 shadow-lg lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center justify-between rounded-xl px-3 text-sm font-semibold text-[#14121A] hover:bg-[#F3EFF7] hover:text-[#5D2E8E]"
              >
                {item.label}
                <ArrowRight size={14} className="text-[#5B5568]" />
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
