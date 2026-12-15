'use client';

import { useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight, Play } from 'lucide-react';
import Image from '@/components/OptimizedImage';
import Reveal from '@/components/home-shared/motion/Reveal';
import { portfolioItems, videoItems } from '@/components/komukuna-event/portfolio-data';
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

  // Cursor-following preview coordinates (zero React re-renders on pointermove!)
  const floatX = useMotionValue(0);
  const floatY = useMotionValue(0);
  const smoothX = useSpring(floatX, { stiffness: 300, damping: 28, mass: 0.4 });
  const smoothY = useSpring(floatY, { stiffness: 300, damping: 28, mass: 0.4 });

  const featured = portfolioItems[featuredIdx];
  const indexAlbums = portfolioItems.slice(0, 8);

  const onListMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    floatX.set(e.clientX - rect.left + 28);
    floatY.set(e.clientY - rect.top - 96);
  };

  return (
    <section
      id="portofolio"
      className="home1-section-defer border-t border-white/10 bg-[#0D0D11] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="home1-mono text-xs uppercase tracking-[0.2em] text-[#D8C39E]">
                04 · Selected Works &amp; Archive
              </p>
              <h2 className="home1-serif mt-4 text-4xl leading-[1.06] text-[#F5F2EB] sm:text-6xl">
                Momen <span className="italic text-[#D8C39E]">Eksklusif</span> di Setiap Frame.
              </h2>
            </div>
            <Link
              href="/portofolio"
              data-cursor="ARCHIVE"
              className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F2EB] transition-colors hover:border-[#D8C39E] hover:text-[#D8C39E] md:self-auto"
            >
              Lihat Semua Arsip (12 Album + 35 Video)
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </Reveal>

        {/* Featured Event Switcher + Editorial Bento */}
        <div className="mt-10 flex flex-wrap gap-2">
          {portfolioItems.slice(0, 5).map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFeaturedIdx(idx)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200 ${
                featuredIdx === idx
                  ? 'bg-[#F5F2EB] text-[#09090B]'
                  : 'border border-white/10 bg-white/[0.03] text-[#A19E95] hover:text-white'
              }`}
            >
              {plainTitle(item.title)}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-12">
          {/* Primary Video / Event Card */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => setLightbox({ kind: 'album', album: featured })}
              data-cursor="OPEN ALBUM"
              className="group relative block aspect-[9/14] w-full overflow-hidden rounded-[2rem] border border-white/12 bg-black text-left"
            >
              <Image
                src={featured.posterImage || featured.btsImage}
                alt={plainTitle(featured.title)}
                fill
                sizes="(max-width: 768px) 92vw, 360px"
                quality={70}
                className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
              <span className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-sm">
                <Play size={16} fill="currentColor" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <span className="home1-mono text-[10px] uppercase tracking-[0.18em] text-[#D8C39E]">
                  {featured.badge}
                </span>
                <h3 className="home1-serif mt-1 text-3xl text-white">{plainTitle(featured.title)}</h3>
                <p className="mt-1 text-xs text-[#C9C5BC]">{featured.subtitle}</p>
              </div>
            </button>
          </div>

          {/* 4-Piece Gallery Bento */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {[
              { src: featured.templateImage, tag: '01 · TEMPLATE', label: 'Custom Design Frame' },
              { src: featured.printImage, tag: '02 · PRINT 15S', label: 'Hasil Cetak Studio' },
              { src: featured.rawImage, tag: '03 · RAW FILE', label: 'Foto Asli DSLR' },
              { src: featured.btsImage, tag: '04 · BTS', label: 'Atmosfer Booth' },
            ].map((photo) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setLightbox({ kind: 'album', album: featured })}
                data-cursor="ZOOM"
                className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-[#111115] text-left"
              >
                <Image
                  src={photo.src}
                  alt={`${plainTitle(featured.title)} — ${photo.label}`}
                  fill
                  sizes="(max-width: 768px) 92vw, 380px"
                  quality={68}
                  className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="home1-mono block text-[10px] tracking-[0.16em] text-[#D8C39E]">
                    {photo.tag}
                  </span>
                  <span className="mt-0.5 block text-sm font-semibold text-white">{photo.label}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Hover-Reveal Editorial Event Index (Awwwards signature interaction) */}
        <div
          onPointerMove={onListMove}
          onPointerLeave={() => setHoveredAlbumIdx(null)}
          className="relative mt-20 border-t border-white/10 pt-10"
        >
          <div className="mb-6 flex items-center justify-between">
            <h3 className="home1-mono text-xs uppercase tracking-[0.2em] text-[#D8C39E]">
              Indeks Event Terpilih — Arahkan kursor atau klik untuk melihat galeri
            </h3>
            <span className="home1-mono hidden text-xs text-[#A19E95] sm:inline">08 FEATURED</span>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {indexAlbums.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setHoveredAlbumIdx(idx)}
                onFocus={() => setHoveredAlbumIdx(idx)}
                onClick={() => setLightbox({ kind: 'album', album: item })}
                data-cursor="VIEW"
                className="group flex w-full items-center justify-between gap-4 py-4 text-left transition-colors duration-200 hover:bg-white/[0.02] px-2"
              >
                <div className="flex items-baseline gap-4 sm:gap-8">
                  <span className="home1-mono text-xs text-[#A19E95]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="home1-serif text-2xl text-[#F5F2EB] transition-colors group-hover:text-[#D8C39E] sm:text-3xl">
                    {plainTitle(item.title)}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="hidden text-xs text-[#A19E95] md:inline">{item.subtitle}</span>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-[10px] uppercase tracking-[0.14em] text-[#D8C39E]">
                    {item.badge}
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="text-[#A19E95] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                  />
                </div>
              </button>
            ))}
          </div>

          {/* Floating Cursor-Following Preview Card (Desktop Only) */}
          {hoveredAlbumIdx !== null && (
            <motion.div
              aria-hidden="true"
              style={{ x: smoothX, y: smoothY }}
              className="pointer-events-none absolute left-0 top-0 z-30 hidden h-52 w-40 overflow-hidden rounded-2xl border border-[#D8C39E]/40 bg-[#09090B] shadow-2xl lg:block"
            >
              <Image
                src={indexAlbums[hoveredAlbumIdx].printImage}
                alt=""
                fill
                sizes="160px"
                quality={65}
                className="object-cover"
              />
            </motion.div>
          )}
        </div>

        {/* 360° Videobooth Reels Preview Strip */}
        <div className="mt-20">
          <div className="mb-7 flex items-center justify-between gap-4">
            <h3 className="home1-serif text-3xl text-[#F5F2EB]">
              Cuplikan <span className="italic text-[#D8C39E]">Videobooth 360°</span>
            </h3>
            <Link
              href="/portofolio"
              className="home1-mono text-xs uppercase tracking-[0.15em] text-[#D8C39E] hover:text-white"
            >
              Buka 35 Video →
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
            {videoItems.slice(0, 4).map((video) => (
              <button
                key={video.id}
                type="button"
                onClick={() => setLightbox({ kind: 'video', title: video.title, src: video.src })}
                data-cursor="PLAY 360°"
                className="group text-left"
              >
                <div className="relative aspect-[9/16] overflow-hidden rounded-2xl border border-white/10 bg-black">
                  <Image
                    src={getVideoThumbnail(video.src)}
                    alt={video.title}
                    fill
                    sizes="(max-width: 639px) 45vw, 24vw"
                    quality={65}
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.05]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#09090B] transition-transform duration-200 group-hover:scale-105">
                    <Play size={14} fill="currentColor" />
                  </span>
                </div>
                <p className="mt-2.5 truncate text-xs font-medium text-[#E8E4DB] sm:text-sm">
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
