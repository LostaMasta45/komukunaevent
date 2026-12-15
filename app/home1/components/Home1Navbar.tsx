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
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-4 sm:px-6 transition-[background-color,border-color,padding,box-shadow] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          scrolled
            ? 'bg-[#09090B]/88 border-white/15 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.55)] backdrop-blur-md'
            : 'bg-[#09090B]/45 border-white/10 py-3 backdrop-blur-sm'
        }`}
      >
        <Link href="/home1" className="flex items-center gap-2.5" aria-label="Komukuna Booth — Beranda">
          <BrandLogo surface="dark" priority className="!h-10 !w-24 sm:!h-11 sm:!w-28" sizes="112px" />
        </Link>

        <nav className="hidden md:flex items-center gap-7" aria-label="Navigasi utama">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium uppercase tracking-[0.16em] text-[#A19E95] transition-colors duration-200 hover:text-[#F5F2EB]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/portofolio"
            className="text-xs font-medium text-[#D8C39E] transition-colors duration-200 hover:text-white"
          >
            Arsip Penuh
          </Link>
          <Magnetic>
            <HomeBookingTrigger className="inline-flex items-center gap-2 rounded-full bg-[#F5F2EB] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#09090B] transition-transform duration-150 hover:bg-[#D8C39E] active:scale-[0.97]">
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
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#F5F2EB] md:hidden"
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {menuOpen && (
        <div className="mx-auto mt-2 max-w-6xl rounded-3xl border border-white/15 bg-[#111115]/95 p-5 shadow-2xl backdrop-blur-md md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#F5F2EB] hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 border-t border-white/10">
              <HomeBookingTrigger className="flex w-full items-center justify-center gap-2 rounded-full bg-[#E85C90] py-3 text-sm font-semibold text-white">
                Cek Jadwal &amp; Booking
                <ArrowUpRight size={16} />
              </HomeBookingTrigger>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
