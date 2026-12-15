import Link from 'next/link';
import { ArrowUpRight, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import Image from '@/components/OptimizedImage';
import HomeBookingTrigger from '@/components/home-shared/HomeBookingTrigger';
import {
  CONTACT_EMAIL,
  HOME1_COPY,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  TIKTOK_URL,
} from '@/lib/homepage-data';

export default function Home1Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0A090E] pt-14 pb-10 sm:pt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Final Conversion Stage Card */}
        <div className="relative overflow-hidden rounded-3xl border border-[#E85C90]/35 bg-gradient-to-r from-[#21132E] via-[#191322] to-[#261221] p-6 sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-[clamp(1.45rem,4vw,2.35rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-white text-balance">
                {HOME1_COPY.closingTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#D1CDD9] sm:text-base">
                {HOME1_COPY.closingSub}
              </p>
            </div>
            <HomeBookingTrigger className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#E85C90] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(232,92,144,0.3)] transition-colors hover:bg-[#d64a7e] lg:w-auto">
              {HOME1_COPY.closingCta}
              <ArrowUpRight size={17} />
            </HomeBookingTrigger>
          </div>
        </div>

        {/* Footer Meta */}
        <div className="mt-12 grid gap-8 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <Image
              src="/brand/komukuna-light.png"
              alt="Komukuna Booth"
              width={130}
              height={36}
              className="h-8 w-auto object-contain"
            />
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#A7A3B2] sm:text-sm">
              Layanan Photobooth DSLR Unlimited dan Videobooth 360° untuk wedding, wisuda, dan acara instansi di Jombang &amp; Mojokerto.
            </p>
          </div>

          <div className="space-y-2.5 text-xs text-[#D1CDD9] sm:text-sm">
            <p className="font-bold text-white">Kontak Langsung</p>
            <p className="flex items-center gap-2">
              <Phone size={14} className="shrink-0 text-[#F596BA]" />
              {PHONE_DISPLAY}
            </p>
            <p className="flex items-center gap-2">
              <Mail size={14} className="shrink-0 text-[#F596BA]" />
              {CONTACT_EMAIL}
            </p>
            <p className="flex items-center gap-2">
              <MapPin size={14} className="shrink-0 text-[#F596BA]" />
              Jombang &amp; Mojokerto, Jawa Timur
            </p>
          </div>

          <div className="space-y-2.5 text-xs text-[#D1CDD9] sm:text-sm">
            <p className="font-bold text-white">Tautan</p>
            <div className="flex flex-col gap-2">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#F596BA]"
              >
                <Instagram size={14} />
                Instagram @komukunastudio
              </a>
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F596BA]"
              >
                TikTok @komukunastudio
              </a>
              <Link href="/portofolio" className="hover:text-[#F596BA]">
                Arsip Portofolio Lengkap
              </Link>
              <Link href="/syarat-ketentuan" className="hover:text-[#F596BA]">
                Syarat &amp; Ketentuan
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-white/8 pt-6 text-xs text-[#7E798B] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Komukuna Booth. Seluruh hak cipta dilindungi.</p>
          <p>Konsep Studio Stage · /home1</p>
        </div>
      </div>
    </footer>
  );
}
