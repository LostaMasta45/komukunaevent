'use client';

import { useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { ArrowRight, Play } from 'lucide-react';
import Image from '@/components/OptimizedImage';
import TiltCard from '@/components/home-shared/motion/TiltCard';
import Reveal from '@/components/home-shared/motion/Reveal';
import { portfolioItems, videoItems } from '@/components/komukuna-event/portfolio-data';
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
      className="home2-section-defer border-y border-[#E2D9C8] bg-[#EFE9DC] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E244D]">
                Lookbook &amp; Polaroid Wall
              </p>
              <h2 className="home2-serif mt-3 text-4xl leading-[1.02] text-[#1C1917] sm:text-6xl">
                Momen <span className="italic text-[#8E244D]">Eksklusif</span> dari Berbagai Acara.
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
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    filter === key
                      ? 'bg-[#1C1917] text-[#FDFBF7]'
                      : 'border border-[#E2D9C8] bg-[#FDFBF7] text-[#635C54] hover:text-[#1C1917]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Photobooth Polaroid Cards */}
        {showPhoto && (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {portfolioItems.slice(0, 6).map((item, idx) => (
              <TiltCard key={item.id} maxTilt={4} cursorLabel="BUKA ALBUM">
                <button
                  type="button"
                  onClick={() => setLightbox({ kind: 'album', album: item })}
                  className="home2-polaroid-shadow group flex h-full w-full flex-col rounded-2xl border border-[#E2D9C8] bg-[#FDFBF7] p-3.5 pb-5 text-left transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#EFE9DC]">
                    <Image
                      src={idx % 2 === 0 ? item.printImage : item.templateImage}
                      alt={plainTitle(item.title)}
                      fill
                      sizes="(max-width: 639px) 92vw, (max-width: 1024px) 46vw, 340px"
                      quality={70}
                      className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-[#FDFBF7]/92 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1C1917]">
                      {item.badge}
                    </span>
                  </div>
                  <div className="mt-4 flex items-end justify-between gap-3 px-1">
                    <div>
                      <h3 className="home2-serif text-2xl leading-tight text-[#1C1917]">
                        {plainTitle(item.title)}
                      </h3>
                      <p className="mt-0.5 text-xs text-[#635C54]">{item.subtitle}</p>
                    </div>
                    <span className="text-[11px] font-semibold text-[#8E244D]">4 Foto + BTS</span>
                  </div>
                </button>
              </TiltCard>
            ))}
          </div>
        )}

        {/* Video 360° Strip */}
        {showVideo && (
          <div className="mt-14">
            <div className="mb-6 flex items-center justify-between gap-4">
              <h3 className="home2-serif text-3xl text-[#1C1917]">
                Arsip <span className="italic text-[#8E244D]">Video Booth 360°</span>
              </h3>
              <Link
                href="/portofolio"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#8E244D] hover:text-[#1C1917]"
              >
                Lihat 35+ Video <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
              {videoItems.slice(0, 4).map((video) => (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => setLightbox({ kind: 'video', title: video.title, src: video.src })}
                  data-cursor="PLAY 360°"
                  className="group rounded-2xl border border-[#E2D9C8] bg-[#FDFBF7] p-2.5 pb-3.5 text-left shadow-sm transition-transform duration-200 hover:-translate-y-1"
                >
                  <div className="relative aspect-[9/16] overflow-hidden rounded-xl bg-black">
                    <Image
                      src={getVideoThumbnail(video.src)}
                      alt={video.title}
                      fill
                      sizes="(max-width: 639px) 45vw, 24vw"
                      quality={65}
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <span className="absolute bottom-2.5 right-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#FDFBF7] text-[#1C1917] shadow">
                      <Play size={14} fill="currentColor" />
                    </span>
                  </div>
                  <p className="mt-2.5 truncate px-1 text-xs font-semibold text-[#1C1917]">
                    {video.title}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-12 text-center">
          <Link
            href="/portofolio"
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#1C1917] bg-transparent px-7 py-3 text-sm font-semibold text-[#1C1917] transition-colors hover:bg-[#1C1917] hover:text-[#FDFBF7]"
          >
            Jelajahi Semua 12 Album &amp; 35 Video
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      <MediaLightboxModal payload={lightbox} onClose={() => setLightbox(null)} theme="cream" />
    </section>
  );
}
