'use client';

import { useState } from 'react';
import { ArrowUpRight, Eye, Layers } from 'lucide-react';
import Image from '@/components/OptimizedImage';
import MediaLightboxModal from '@/components/home-shared/MediaLightboxModal';
import type { PhotoboothItemProps } from '@/components/komukuna-event/BentoGridSpotlight';
import { CURATED_PORTFOLIO_ITEMS, HOME2_COPY } from '@/lib/homepage-data';

export default function Home2Portfolio() {
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [modalItem, setModalItem] = useState<PhotoboothItemProps | null>(null);

  const featured = CURATED_PORTFOLIO_ITEMS[featuredIdx] ?? CURATED_PORTFOLIO_ITEMS[0];

  return (
    <section id="galeri" className="bg-[#FAF9FC] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B83267]">
            {HOME2_COPY.portfolioEyebrow}
          </p>
          <h2 className="mt-2 text-[clamp(1.65rem,4.4vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#14121A]">
            {HOME2_COPY.portfolioHeading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5B5568] sm:text-base">
            {HOME2_COPY.portfolioSub}
          </p>
        </div>

        {/* Interactive Editorial Spotlight Card */}
        <div className="mt-9 grid gap-6 rounded-3xl border border-[#E5DFEE] bg-white p-4 shadow-[0_12px_36px_rgba(20,18,26,0.05)] sm:p-6 lg:grid-cols-12 lg:items-center">
          <div className="min-w-0 lg:col-span-6">
            <button
              type="button"
              onClick={() => setModalItem(featured)}
              data-cursor="INSPECT"
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#F3EFF7] text-left"
            >
              <Image
                src={featured.printImage ?? featured.templateImage}
                alt={featured.title}
                fill
                sizes="(max-width: 1024px) 92vw, 48vw"
                quality={78}
                className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
              />
              <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-2 text-xs font-bold text-[#14121A] shadow-md">
                <Eye size={14} className="text-[#E85C90]" />
                Buka 4 Detail Foto
              </span>
            </button>
          </div>

          <div className="min-w-0 lg:col-span-6 lg:pl-4">
            <span className="inline-block rounded-full bg-[#F3EFF7] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#5D2E8E]">
              {featured.badge ?? 'Acara Terpilih'}
            </span>
            <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-[#14121A] sm:text-3xl">
              {featured.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#5B5568] sm:text-base">
              {featured.subtitle ?? 'Photobooth Unlimited 4R dengan frame custom sesuai tema acara.'}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#5D2E8E]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5DFEE] bg-[#FAF9FC] px-3 py-1.5">
                <Layers size={13} className="text-[#E85C90]" />
                Tersedia: Hasil Cetak · Template · Raw · BTS
              </span>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setModalItem(featured)}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#14121A] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#5D2E8E] sm:text-sm"
              >
                Perbesar &amp; Bandingkan
                <ArrowUpRight size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* 8 Curated Event Selector Grid */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {CURATED_PORTFOLIO_ITEMS.map((item, idx) => {
            const active = idx === featuredIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFeaturedIdx(idx)}
                className={`group flex flex-col overflow-hidden rounded-2xl border bg-white text-left transition-colors ${
                  active
                    ? 'border-[#E85C90] ring-2 ring-[#E85C90]/20'
                    : 'border-[#E5DFEE] hover:border-[#5D2E8E]/40'
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3EFF7]">
                  <Image
                    src={item.printImage ?? item.templateImage}
                    alt={item.title}
                    fill
                    sizes="(max-width: 639px) 46vw, 24vw"
                    quality={68}
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-3">
                  <p className="truncate text-xs font-bold text-[#14121A] sm:text-sm">
                    {item.title}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-[#5B5568]">
                    {item.badge ?? 'Photobooth'}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <MediaLightboxModal
        payload={modalItem ? { kind: 'album', album: modalItem } : null}
        onClose={() => setModalItem(null)}
        theme="light"
      />
    </section>
  );
}
