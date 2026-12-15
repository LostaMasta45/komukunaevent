import Link from 'next/link';
import { ArrowRight, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import Image from '@/components/OptimizedImage';
import HomeBookingTrigger from '@/components/home-shared/HomeBookingTrigger';
import {
  CONTACT_EMAIL,
  HOME2_COPY,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  TIKTOK_URL,
} from '@/lib/homepage-data';

export default function Home2Footer() {
  return (
    <footer className="border-t border-[#E5DFEE] bg-white pt-14 pb-10 sm:pt-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Framed Editorial Closing Card */}
        <div className="rounded-3xl border border-[#E5DFEE] bg-gradient-to-br from-[#F7F1FB] via-white to-[#FDF1F6] p-6 text-center sm:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B83267]">
            {HOME2_COPY.closingEyebrow}
          </p>
          <h2 className="mx-auto mt-2.5 max-w-2xl text-[clamp(1.5rem,4.2vw,2.5rem)] font-extrabold leading-[1.14] tracking-[-0.025em] text-[#14121A] text-balance">
            {HOME2_COPY.closingTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#5B5568] sm:text-base">
            {HOME2_COPY.closingSub}
          </p>
          <div className="mt-7 flex justify-center">
            <HomeBookingTrigger className="inline-flex min-h-12 w-full max-w-xs items-center justify-center gap-2 rounded-full bg-[#5D2E8E] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(93,46,142,0.24)] transition-colors hover:bg-[#E85C90] sm:w-auto">
              {HOME2_COPY.closingCta}
              <ArrowRight size={16} />
            </HomeBookingTrigger>
          </div>
        </div>

        {/* Clean Minimal Footer Columns */}
        <div className="mt-12 grid gap-8 border-t border-[#E5DFEE] pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <Image
              src="/brand/komukuna-dark.png"
              alt="Komukuna Booth"
              width={130}
              height={36}
              className="h-8 w-auto object-contain"
            />
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#5B5568] sm:text-sm">
              Partner Photobooth DSLR Unlimited dan Videobooth 360° untuk pernikahan, wisuda, ulang tahun, dan acara instansi di Jombang &amp; Mojokerto.
            </p>
          </div>

          <div className="space-y-2.5 text-xs text-[#5B5568] sm:text-sm">
            <p className="font-bold text-[#14121A]">Hubungi Kami</p>
            <p className="flex items-center gap-2">
              <Phone size={14} className="shrink-0 text-[#E85C90]" />
              {PHONE_DISPLAY}
            </p>
            <p className="flex items-center gap-2">
              <Mail size={14} className="shrink-0 text-[#E85C90]" />
              {CONTACT_EMAIL}
            </p>
            <p className="flex items-center gap-2">
              <MapPin size={14} className="shrink-0 text-[#E85C90]" />
              Jombang &amp; Mojokerto, Jawa Timur
            </p>
          </div>

          <div className="space-y-2.5 text-xs text-[#5B5568] sm:text-sm">
            <p className="font-bold text-[#14121A]">Eksplorasi</p>
            <div className="flex flex-col gap-2">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#5D2E8E]"
              >
                <Instagram size={14} />
                Instagram @komukunastudio
              </a>
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#5D2E8E]"
              >
                TikTok @komukunastudio
              </a>
              <Link href="/portofolio" className="hover:text-[#5D2E8E]">
                Portofolio Lengkap
              </Link>
              <Link href="/syarat-ketentuan" className="hover:text-[#5D2E8E]">
                Syarat &amp; Ketentuan
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-[#E5DFEE] pt-6 text-xs text-[#7D768C] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Komukuna Booth. Seluruh hak cipta dilindungi.</p>
          <p>Konsep Atelier Lookbook · /home2</p>
        </div>
      </div>
    </footer>
  );
}
