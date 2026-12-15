'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import Image from '@/components/OptimizedImage';
import HomeBookingTrigger from '@/components/home-shared/HomeBookingTrigger';
import { HOME1_COPY } from '@/lib/homepage-data';

const NAV_LINKS = [
  { href: '#keunggulan', label: 'Keunggulan' },
  { href: '#videobooth', label: '360°' },
  { href: '#galeri', label: 'Galeri' },
  { href: '#harga', label: 'Harga' },
  { href: '#faq', label: 'FAQ' },
];

export default function Home1Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl border px-4 py-2.5 transition-[background-color,border-color,box-shadow] duration-200 sm:rounded-full sm:px-5 ${
          scrolled || mobileOpen
            ? 'border-white/15 bg-[#121017]/95 shadow-[0_14px_40px_rgba(0,0,0,0.55)] backdrop-blur-md'
            : 'border-white/10 bg-[#121017]/75 backdrop-blur-md'
        }`}
      >
        <Link href="/home1" className="flex min-w-0 items-center gap-2.5">
          <Image
            src="/brand/komukuna-light.png"
            alt="Komukuna Booth"
            width={118}
            height={32}
            className="h-7 w-auto object-contain sm:h-8"
            priority
          />
          <span className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-[#D1CDD9] md:inline-flex">
            <span className="home1-tally-dot h-1.5 w-1.5 rounded-full bg-[#E85C90]" />
            Jombang &amp; Mojokerto
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Navigasi Studio Stage">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#D1CDD9] transition-colors hover:text-[#F596BA]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <HomeBookingTrigger className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#E85C90] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#d64a7e] sm:px-5 sm:text-sm">
            <span>{HOME1_COPY.navCta}</span>
            <ArrowUpRight size={15} />
          </HomeBookingTrigger>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white lg:hidden"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl border border-white/12 bg-[#14121B]/98 p-4 shadow-2xl backdrop-blur-md lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-11 items-center justify-between rounded-xl px-3 text-sm font-semibold text-white/90 hover:bg-white/[0.06] hover:text-[#F596BA]"
              >
                {item.label}
                <ArrowUpRight size={15} className="text-[#A7A3B2]" />
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
