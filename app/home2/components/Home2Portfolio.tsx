'use client';

import { useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { ArrowRight, Play } from 'lucide-react';
import Image from '@/components/OptimizedImage';
import TiltCard from '@/components/home-shared/motion/TiltCard';
import Reveal from '@/components/home-shared/motion/Reveal';
import { CURATED_PORTFOLIO_ITEMS, CURATED_VIDEOS_360 } from '@/lib/homepage-data';
import { plainTitle } from '@/components/komukuna-event/portfolio-types';
import { getVideoThumbnail } from '@/lib/cloudinary-videos';
import type { LightboxPayload } from '@/components/home-shared/MediaLightboxModal';

const MediaLightboxModal = dynamic(
  () => import('@/components/home-shared/MediaLightboxModal'),
  { ssr: false },
);

export default function Home2Portfolio() {
  const [filter, setFilter] = useState<'all' | 'photobooth' | 'videobooth'>('all');
  const [lightbox, setLightbox] = useState<LightboxPayload | null>(null);

  const showPhoto = filter === 'all' || filter === 'photobooth';
  const showVideo = filter === 'all' || filter === 'videobooth';

  return (
    <section
      id="portofolio"
      className="home2-section-defer border-y border-[#E5DFEE] bg-[#F3EFF7] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B83267]">
                Portofolio Pilihan
              </p>
              <h2 className="mt-2.5 text-[clamp(1.75rem,4.8vw,3.15rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#14121A] text-balance">
                Momen <span className="text-[#5D2E8E]">Eksklusif</span> dari Berbagai Acara.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  ['all', 'Semua'],
                  ['photobooth', 'Photobooth'],
                  ['videobooth', 'Video 360°'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`min-h-9 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    filter === key
                      ? 'bg-[#5D2E8E] text-white'
                      : 'border border-[#E5DFEE] bg-white text-[#5B5568] hover:text-[#14121A]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Curated Photobooth Polaroid Cards */}
        {showPhoto && (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CURATED_PORTFOLIO_ITEMS.slice(0, 6).map((item) => (
              <TiltCard key={item.id} maxTilt={4} cursorLabel="BUKA ALBUM" className="min-w-0">
                <button
                  type="button"
                  onClick={() => setLightbox({ kind: 'album', album: item })}
                  className="home2-polaroid-shadow group flex h-full w-full flex-col rounded-2xl border border-[#E5DFEE] bg-white p-3 pb-4 text-left transition-transform duration-300 hover:-translate-y-1 sm:p-3.5 sm:pb-5"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#F3EFF7]">
                    <Image
                      src={item.printImage}
                      alt={plainTitle(item.title)}
                      fill
                      sizes="(max-width: 639px) 92vw, (max-width: 1024px) 46vw, 340px"
                      quality={72}
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-[#5D2E8E] shadow-sm">
                      {item.badge}
                    </span>
                  </div>
                  <div className="mt-3.5 flex items-end justify-between gap-3 px-0.5">
                    <div className="min-w-0">
                      <h3 className="truncate text-base font-bold text-[#14121A] sm:text-lg">
                        {plainTitle(item.title)}
                      </h3>
                      <p className="mt-0.5 truncate text-xs text-[#5B5568]">{item.subtitle}</p>
                    </div>
                    <span className="shrink-0 text-[11px] font-semibold text-[#B83267]">
                      4 Foto + BTS
                    </span>
                  </div>
                </button>
              </TiltCard>
            ))}
          </div>
        )}

        {/* Curated Video 360° Strip */}
        {showVideo && (
          <div className="mt-12">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-xl font-bold text-[#14121A] sm:text-2xl">
                Arsip <span className="text-[#5D2E8E]">Video Booth 360°</span>
              </h3>
              <Link
                href="/portofolio"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B83267] hover:text-[#5D2E8E]"
              >
                Lihat 35+ Video <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3.5 md:grid-cols-4 md:gap-5">
              {CURATED_VIDEOS_360.map((video) => (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => setLightbox({ kind: 'video', title: video.title, src: video.src })}
                  data-cursor="PLAY 360°"
                  className="group min-w-0 rounded-2xl border border-[#E5DFEE] bg-white p-2 pb-3 text-left shadow-sm transition-transform duration-200 hover:-translate-y-1 sm:p-2.5 sm:pb-3.5"
                >
                  <div className="relative aspect-[9/16] overflow-hidden rounded-xl bg-black">
                    <Image
                      src={getVideoThumbnail(video.src)}
                      alt={video.title}
                      fill
                      sizes="(max-width: 639px) 45vw, 24vw"
                      quality={65}
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <span className="absolute bottom-2.5 right-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#E85C90] text-white shadow">
                      <Play size={14} fill="currentColor" />
                    </span>
                  </div>
                  <p className="mt-2 truncate px-1 text-xs font-semibold text-[#14121A]">
                    {video.title}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-10 text-center">
          <Link
            href="/portofolio"
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#5D2E8E] bg-white px-7 py-3 text-sm font-semibold text-[#5D2E8E] transition-colors hover:bg-[#5D2E8E] hover:text-white"
          >
            Jelajahi Semua 12 Album &amp; 35 Video
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      <MediaLightboxModal payload={lightbox} onClose={() => setLightbox(null)} theme="light" />
    </section>
  );
}
