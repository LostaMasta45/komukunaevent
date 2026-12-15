'use client';

import { Camera, Check, Infinity as InfinityIcon, Palette, Printer, QrCode, X } from 'lucide-react';
import Image from '@/components/OptimizedImage';
import SpotlightCard from '@/components/home-shared/motion/SpotlightCard';
import { HOME1_COPY } from '@/lib/homepage-data';

export default function Home1Services() {
  const c = HOME1_COPY.bentoCards;

  return (
    <section id="keunggulan" className="bg-[#0F0F0F] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F596BA]">
            {HOME1_COPY.bentoEyebrow}
          </p>
          <h2 className="mt-2 text-[clamp(1.65rem,4.5vw,2.85rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-white">
            {HOME1_COPY.bentoHeading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A7A3B2] sm:text-base">
            {HOME1_COPY.bentoSub}
          </p>
        </div>

        {/* 12-Column Interactive Dark Bento Grid */}
        <div className="mt-9 grid gap-4 sm:mt-12 lg:grid-cols-12">
          {/* Card 1 (7 cols) — Unlimited Comparison */}
          <SpotlightCard
            spotlightColor="rgba(232, 92, 144, 0.16)"
            className="flex flex-col justify-between rounded-3xl border border-[#E85C90]/30 bg-gradient-to-br from-[#1B1424] via-[#16141C] to-[#121017] p-5 sm:p-7 lg:col-span-7"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#E85C90]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#F596BA]">
                <InfinityIcon size={14} />
                {c.unlimitedLabel}
              </div>
              <h3 className="mt-4 text-xl font-bold leading-snug text-white sm:text-2xl">
                {c.unlimitedTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#D1CDD9]">{c.unlimitedBody}</p>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/8 bg-white/[0.02] p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#A7A3B2]">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-[#A7A3B2]">
                    <X size={12} />
                  </span>
                  {c.otherVendorTitle}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#A7A3B2]">{c.otherVendorDesc}</p>
              </div>

              <div className="rounded-2xl border border-[#E85C90]/35 bg-[#E85C90]/10 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-white">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#E85C90] text-white">
                    <Check size={12} />
                  </span>
                  {c.komukunaTitle}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#F5D6E3]">{c.komukunaDesc}</p>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 2 (5 cols) — DSLR + Studio Lighting Visual */}
          <SpotlightCard
            spotlightColor="rgba(182, 149, 245, 0.16)"
            className="flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#16141C] lg:col-span-5"
          >
            <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#1D1928]">
              <Image
                src="/komukuna-event/process/fotobts10.png"
                alt="Hasil foto kamera DSLR dan studio flash Komukuna"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                quality={72}
                className="object-cover object-top"
              />
              <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                <Camera size={12} className="text-[#F596BA]" />
                DSLR + Studio Flash
              </span>
            </div>
            <div className="p-5 sm:p-6">
              <h3 className="text-lg font-bold text-white">{c.dslrTitle}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#A7A3B2]">{c.dslrDesc}</p>
            </div>
          </SpotlightCard>

          {/* Card 3 (4 cols) — 15s Print */}
          <SpotlightCard className="flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#16141C] lg:col-span-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1D1928]">
              <Image
                src="/komukuna-event/process/hasil-cetak8.jpg"
                alt="Hasil cetak photostrip kering dalam 15 detik"
                fill
                sizes="(max-width: 1024px) 100vw, 32vw"
                quality={70}
                className="object-cover"
              />
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#F596BA]">
                <Printer size={14} />
                4R &amp; Photostrip
              </div>
              <h3 className="mt-2 text-base font-bold text-white sm:text-lg">{c.printTitle}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#A7A3B2]">{c.printDesc}</p>
            </div>
          </SpotlightCard>

          {/* Card 4 (4 cols) — Custom Frame */}
          <SpotlightCard className="flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#16141C] lg:col-span-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1D1928]">
              <Image
                src="/komukuna-event/process/hasil-template12.png"
                alt="Desain frame custom mengikuti undangan pengantin"
                fill
                sizes="(max-width: 1024px) 100vw, 32vw"
                quality={70}
                className="object-cover"
              />
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#B695F5]">
                <Palette size={14} />
                Gratis Desain Custom
              </div>
              <h3 className="mt-2 text-base font-bold text-white sm:text-lg">{c.frameTitle}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#A7A3B2]">{c.frameDesc}</p>
            </div>
          </SpotlightCard>

          {/* Card 5 (4 cols) — QR Soft File */}
          <SpotlightCard className="flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#16141C] lg:col-span-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1D1928]">
              <Image
                src="/komukuna-event/process/exp-crowd.JPG"
                alt="Tamu acara antre dan mengunduh soft file via QR code"
                fill
                sizes="(max-width: 1024px) 100vw, 32vw"
                quality={70}
                className="object-cover"
              />
            </div>
            <div className="p-5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#F596BA]">
                <QrCode size={14} />
                QR &amp; Galeri Online
              </div>
              <h3 className="mt-2 text-base font-bold text-white sm:text-lg">{c.qrTitle}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#A7A3B2]">{c.qrDesc}</p>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
