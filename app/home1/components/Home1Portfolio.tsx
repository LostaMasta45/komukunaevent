'use client';

import { useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight, Play } from 'lucide-react';
import Image from '@/components/OptimizedImage';
import Reveal from '@/components/home-shared/motion/Reveal';
import { CURATED_PORTFOLIO_ITEMS, CURATED_VIDEOS_360 } from '@/lib/homepage-data';
import { plainTitle } from '@/components/komukuna-event/portfolio-types';
import { getVideoThumbnail } from '@/lib/cloudinary-videos';
import type { LightboxPayload } from '@/components/home-shared/MediaLightboxModal';

const MediaLightboxModal = dynamic(
  () => import('@/components/home-shared/MediaLightboxModal'),
  { ssr: false },
);

export default function Home1Portfolio() {
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const [hoveredAlbumIdx, setHoveredAlbumIdx] = useState<number | null>(null);
  const [lightbox, setLightbox] = useState<LightboxPayload | null>(null);

  const floatX = useMotionValue(0);
  const floatY = useMotionValue(0);
  const smoothX = useSpring(floatX, { stiffness: 300, damping: 28, mass: 0.4 });
  const smoothY = useSpring(floatY, { stiffness: 300, damping: 28, mass: 0.4 });

  const featured = CURATED_PORTFOLIO_ITEMS[featuredIdx];

  const onListMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    floatX.set(e.clientX - rect.left + 28);
    floatY.set(e.clientY - rect.top - 96);
  };

  return (
    <section
      id="portofolio"
      className="home1-section-defer border-t border-white/10 bg-[#131318] py-16 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F596BA]">
                04 · Portofolio Pilihan
              </p>
              <h2 className="mt-3 text-[clamp(1.75rem,4.8vw,3.25rem)] font-bold leading-[1.12] tracking-[-0.025em] text-white text-balance">
                Momen <span className="text-[#E85C90]">Eksklusif</span> di Setiap Acara.
              </h2>
            </div>
            <Link
              href="/portofolio"
              data-cursor="ARCHIVE"
              className="inline-flex min-h-10 items-center gap-1.5 self-start rounded-full border border-white/15 px-5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#E85C90] hover:text-[#F596BA] md:self-auto"
            >
              Arsip Lengkap (12 Album + 35 Video)
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </Reveal>

        {/* Curated Featured Event Switcher — Wraps cleanly on mobile */}
        <div className="mt-8 flex flex-wrap gap-2">
          {CURATED_PORTFOLIO_ITEMS.slice(0, 5).map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFeaturedIdx(idx)}
              className={`min-h-9 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                featuredIdx === idx
                  ? 'bg-[#E85C90] text-white'
                  : 'border border-white/12 bg-white/[0.03] text-[#A7A3B2] hover:text-white'
              }`}
            >
              {plainTitle(item.title)}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-12">
          {/* Primary Highlight Print / Video Card */}
          <div className="min-w-0 lg:col-span-5">
            <button
              type="button"
              onClick={() => setLightbox({ kind: 'album', album: featured })}
              data-cursor="OPEN ALBUM"
              className="group relative block aspect-[4/5] w-full overflow-hidden rounded-3xl border border-white/12 bg-black text-left"
            >
              <Image
                src={featured.printImage}
                alt={plainTitle(featured.title)}
                fill
                sizes="(max-width: 768px) 92vw, 440px"
                quality={72}
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <span className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white backdrop-blur-sm">
                <Play size={16} fill="currentColor" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <span className="inline-block rounded-full bg-[#E85C90] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                  {featured.badge}
                </span>
                <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                  {plainTitle(featured.title)}
                </h3>
                <p className="mt-1 text-xs text-[#D1CDD9] sm:text-sm">{featured.subtitle}</p>
              </div>
            </button>
          </div>

          {/* 4-Piece Gallery Bento */}
          <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-4 lg:col-span-7">
            {[
              { src: featured.templateImage, tag: 'Template', label: 'Desain Frame Custom' },
              { src: featured.printImage, tag: 'Cetak 15s', label: 'Hasil Cetak Studio' },
              { src: featured.rawImage, tag: 'File Raw', label: 'Foto Asli DSLR' },
              { src: featured.btsImage, tag: 'BTS', label: 'Suasana Booth' },
            ].map((photo) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setLightbox({ kind: 'album', album: featured })}
                data-cursor="ZOOM"
                className="group relative aspect-[4/4] sm:aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-[#16161C] text-left"
              >
                <Image
                  src={photo.src}
                  alt={`${plainTitle(featured.title)} — ${photo.label}`}
                  fill
                  sizes="(max-width: 639px) 46vw, 340px"
                  quality={68}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#F596BA]">
                    {photo.tag}
                  </span>
                  <span className="mt-0.5 block text-xs font-semibold text-white leading-snug sm:text-sm">
                    {photo.label}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Hover-Reveal Editorial Event Index — Mobile-Safe Stack */}
        <div
          onPointerMove={onListMove}
          onPointerLeave={() => setHoveredAlbumIdx(null)}
          className="relative mt-16 border-t border-white/10 pt-8 sm:mt-20 sm:pt-10"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F596BA]">
              Koleksi Event Terpilih — Klik untuk melihat detail album
            </h3>
            <span className="text-xs font-medium text-[#A7A3B2]">08 Album Kurasi</span>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {CURATED_PORTFOLIO_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setHoveredAlbumIdx(idx)}
                onFocus={() => setHoveredAlbumIdx(idx)}
                onClick={() => setLightbox({ kind: 'album', album: item })}
                data-cursor="VIEW"
                className="group flex w-full flex-col gap-2 px-2 py-4 text-left transition-colors duration-200 hover:bg-white/[0.03] sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <div className="flex min-w-0 items-baseline gap-3 sm:gap-6">
                  <span className="shrink-0 text-xs font-bold tabular-nums text-[#E85C90]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <span className="block text-base font-bold text-white transition-colors group-hover:text-[#F596BA] sm:text-xl">
                      {plainTitle(item.title)}
                    </span>
                    <span className="mt-0.5 block text-xs text-[#A7A3B2] sm:hidden">
                      {item.subtitle}
                    </span>
                  </div>
                </div>
                <div className="flex shrink-0 items-center justify-between gap-3 pl-7 sm:justify-end sm:pl-0">
                  <span className="hidden text-xs text-[#A7A3B2] md:inline">{item.subtitle}</span>
                  <span className="rounded-full border border-white/12 bg-white/[0.03] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#F596BA]">
                    {item.badge}
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="text-[#A7A3B2] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                  />
                </div>
              </button>
            ))}
          </div>

          {hoveredAlbumIdx !== null && (
            <motion.div
              aria-hidden="true"
              style={{ x: smoothX, y: smoothY }}
              className="pointer-events-none absolute left-0 top-0 z-30 hidden h-52 w-40 overflow-hidden rounded-2xl border border-[#E85C90]/50 bg-[#0F0F0F] shadow-2xl lg:block"
            >
              <Image
                src={CURATED_PORTFOLIO_ITEMS[hoveredAlbumIdx].printImage}
                alt=""
                fill
                sizes="160px"
                quality={65}
                className="object-cover"
              />
            </motion.div>
          )}
        </div>

        {/* Curated 360° Videobooth Reels */}
        <div className="mt-16 sm:mt-20">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-xl font-bold text-white sm:text-2xl">
              Cuplikan <span className="text-[#B695F5]">Videobooth 360°</span>
            </h3>
            <Link
              href="/portofolio"
              className="text-xs font-semibold text-[#F596BA] hover:text-white"
            >
              Buka 35 Video →
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3.5 md:grid-cols-4 md:gap-5">
            {CURATED_VIDEOS_360.map((video) => (
              <button
                key={video.id}
                type="button"
                onClick={() => setLightbox({ kind: 'video', title: video.title, src: video.src })}
                data-cursor="PLAY 360°"
                className="group min-w-0 text-left"
              >
                <div className="relative aspect-[9/16] overflow-hidden rounded-2xl border border-white/10 bg-black">
                  <Image
                    src={getVideoThumbnail(video.src)}
                    alt={video.title}
                    fill
                    sizes="(max-width: 639px) 46vw, 24vw"
                    quality={65}
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#E85C90] text-white shadow transition-transform duration-200 group-hover:scale-105">
                    <Play size={14} fill="currentColor" />
                  </span>
                </div>
                <p className="mt-2 truncate text-xs font-semibold text-[#E8E4F0] sm:text-sm">
                  {video.title}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>

      <MediaLightboxModal payload={lightbox} onClose={() => setLightbox(null)} theme="dark" />
    </section>
  );
}
