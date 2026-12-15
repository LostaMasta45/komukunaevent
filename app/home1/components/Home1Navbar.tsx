'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import BrandLogo from '@/components/branding/BrandLogo';
import Magnetic from '@/components/home-shared/motion/Magnetic';
import HomeBookingTrigger from '@/components/home-shared/HomeBookingTrigger';

const NAV_LINKS = [
  { href: '#layanan', label: 'Layanan' },
  { href: '#videobooth', label: 'Video 360°' },
  { href: '#portofolio', label: 'Portofolio' },
  { href: '#pricing', label: 'Pricelist' },
  { href: '#faq', label: 'FAQ' },
];

export default function Home1Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border px-4 sm:px-6 transition-[background-color,border-color,padding,box-shadow] duration-300 ease-out ${
          scrolled
            ? 'bg-[#0F0F0F]/90 border-white/15 py-2 shadow-[0_12px_40px_rgba(0,0,0,0.55)] backdrop-blur-md'
            : 'bg-[#0F0F0F]/55 border-white/10 py-2.5 backdrop-blur-sm'
        }`}
      >
        <Link href="/home1" className="flex shrink-0 items-center" aria-label="Komukuna Booth — Beranda">
          <BrandLogo surface="dark" priority className="!h-9 !w-24 sm:!h-11 sm:!w-28" sizes="112px" />
        </Link>

        <nav className="hidden md:flex items-center gap-7" aria-label="Navigasi utama">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold uppercase tracking-[0.12em] text-[#A7A3B2] transition-colors duration-200 hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/portofolio"
            className="text-xs font-semibold text-[#F596BA] transition-colors duration-200 hover:text-white"
          >
            Arsip Penuh
          </Link>
          <Magnetic>
            <HomeBookingTrigger className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#E85C90] px-5 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#d64a7e] active:scale-[0.97]">
              Booking
              <ArrowUpRight size={14} />
            </HomeBookingTrigger>
          </Magnetic>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white md:hidden"
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {menuOpen && (
        <div className="mx-auto mt-2 max-w-6xl rounded-3xl border border-white/15 bg-[#16161C]/95 p-4 shadow-2xl backdrop-blur-md md:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="min-h-11 flex items-center rounded-xl px-3.5 text-sm font-medium text-[#F8F7FA] hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/portofolio"
              onClick={() => setMenuOpen(false)}
              className="min-h-11 flex items-center rounded-xl px-3.5 text-sm font-medium text-[#F596BA] hover:bg-white/5"
            >
              Arsip Portofolio
            </Link>
            <div className="pt-2 mt-1 border-t border-white/10">
              <HomeBookingTrigger className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#E85C90] py-2.5 text-sm font-semibold text-white">
                Cek Jadwal &amp; Booking
                <ArrowUpRight size={15} />
              </HomeBookingTrigger>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
