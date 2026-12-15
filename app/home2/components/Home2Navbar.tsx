'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Menu, X } from 'lucide-react';
import BrandLogo from '@/components/branding/BrandLogo';
import Magnetic from '@/components/home-shared/motion/Magnetic';
import HomeBookingTrigger from '@/components/home-shared/HomeBookingTrigger';

const NAV_LINKS = [
  { href: '#layanan', label: 'Photobooth' },
  { href: '#videobooth', label: 'Video 360°' },
  { href: '#portofolio', label: 'Lookbook' },
  { href: '#pricing', label: 'Pricelist' },
  { href: '#faq', label: 'FAQ' },
];

export default function Home2Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled
          ? 'border-[#E2D9C8] bg-[#F6F2EA]/92 shadow-[0_8px_28px_rgba(28,25,23,0.06)] backdrop-blur-md'
          : 'border-[#E2D9C8]/70 bg-[#F6F2EA]'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        <Link href="/home2" aria-label="Komukuna Booth — Beranda" className="flex items-center gap-2">
          <BrandLogo surface="light" priority className="!h-10 !w-24 sm:!h-11 sm:!w-28" sizes="112px" />
        </Link>

        <nav className="hidden md:flex items-center gap-8" aria-label="Navigasi utama">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#635C54] transition-colors duration-200 hover:text-[#1C1917]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/portofolio"
            className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8E244D] hover:text-[#1C1917]"
          >
            Arsip
          </Link>
          <Magnetic strength={0.18}>
            <HomeBookingTrigger className="group inline-flex items-center gap-2 rounded-full bg-[#1C1917] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FDFBF7] transition-colors hover:bg-[#8E244D]">
              Cek Tanggal
              <ArrowRight
                size={14}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </HomeBookingTrigger>
          </Magnetic>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E2D9C8] bg-[#FDFBF7] text-[#1C1917] md:hidden"
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[#E2D9C8] bg-[#FDFBF7] px-5 py-4 md:hidden">
          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#1C1917] hover:bg-[#F6F2EA]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2">
              <HomeBookingTrigger className="flex w-full items-center justify-center gap-2 rounded-full bg-[#8E244D] py-3 text-sm font-semibold text-[#FDFBF7]">
                Cek Jadwal &amp; Booking
                <ArrowRight size={15} />
              </HomeBookingTrigger>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
