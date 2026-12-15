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
  { href: '#portofolio', label: 'Portofolio' },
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
          ? 'border-[#E5DFEE] bg-[#FAF9FC]/92 shadow-[0_8px_28px_rgba(20,18,26,0.06)] backdrop-blur-md'
          : 'border-[#E5DFEE]/80 bg-[#FAF9FC]'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-8">
        <Link href="/home2" aria-label="Komukuna Booth — Beranda" className="flex shrink-0 items-center">
          <BrandLogo surface="light" priority className="!h-9 !w-24 sm:!h-11 sm:!w-28" sizes="112px" />
        </Link>

        <nav className="hidden md:flex items-center gap-7" aria-label="Navigasi utama">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#5B5568] transition-colors duration-200 hover:text-[#14121A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/portofolio"
            className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5D2E8E] hover:text-[#E85C90]"
          >
            Arsip
          </Link>
          <Magnetic strength={0.18}>
            <HomeBookingTrigger className="group inline-flex min-h-10 items-center gap-2 rounded-full bg-[#5D2E8E] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#E85C90]">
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
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E5DFEE] bg-white text-[#14121A] md:hidden"
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-[#E5DFEE] bg-white px-4 py-4 shadow-lg md:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="min-h-11 flex items-center rounded-xl px-3.5 text-sm font-medium text-[#14121A] hover:bg-[#F3EFF7]"
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/portofolio"
              onClick={() => setMenuOpen(false)}
              className="min-h-11 flex items-center rounded-xl px-3.5 text-sm font-medium text-[#5D2E8E] hover:bg-[#F3EFF7]"
            >
              Arsip Portofolio
            </Link>
            <div className="pt-2 mt-1 border-t border-[#E5DFEE]">
              <HomeBookingTrigger className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#E85C90] py-2.5 text-sm font-semibold text-white">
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
