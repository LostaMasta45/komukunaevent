'use client';

import { useState } from 'react';
import { ArrowRight, Check, Play, RotateCw, Volume2, VolumeX } from 'lucide-react';
import Image from '@/components/OptimizedImage';
import HomeBookingTrigger from '@/components/home-shared/HomeBookingTrigger';
import { CURATED_VIDEOS_360, HOME2_COPY } from '@/lib/homepage-data';

export default function Home2Videobooth() {
  const [videoIdx, setVideoIdx] = useState(0);
  const [muted, setMuted] = useState(true);
  const activeVideo = CURATED_VIDEOS_360[videoIdx] ?? CURATED_VIDEOS_360[0];

  return (
    <section id="layanan" className="border-t border-[#E5DFEE] bg-[#FAF9FC] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B83267]">
            {HOME2_COPY.servicesEyebrow}
          </p>
          <h2 className="mt-2 text-[clamp(1.65rem,4.4vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#14121A]">
            {HOME2_COPY.servicesHeading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5B5568] sm:text-base">
            {HOME2_COPY.servicesSub}
          </p>
        </div>

        {/* Side-by-Side Service Comparison Cards */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Card A — Photobooth DSLR Unlimited */}
          <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E5DFEE] bg-white shadow-[0_10px_30px_rgba(20,18,26,0.05)]">
            <div>
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F3EFF7]">
                <Image
                  src="/komukuna-event/process/fotobts11.png"
                  alt="Tamu berfoto bersama di Photobooth Komukuna"
                  fill
                  sizes="(max-width: 1024px) 94vw, 46vw"
                  quality={74}
                  className="object-cover object-top"
                />
                <span className="absolute top-3.5 left-3.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#B83267] shadow-sm">
                  {HOME2_COPY.photoboothCard.badge}
                </span>
              </div>

              <div className="p-6 sm:p-7">
                <h3 className="text-xl font-extrabold text-[#14121A] sm:text-2xl">
                  {HOME2_COPY.photoboothCard.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5B5568]">
                  {HOME2_COPY.photoboothCard.desc}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-[#E5DFEE] pt-5">
                  {HOME2_COPY.photoboothCard.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-[#14121A]">
                      <Check size={16} className="mt-0.5 shrink-0 text-[#E85C90]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-6 pb-6 sm:px-7 sm:pb-7">
              <HomeBookingTrigger
                initialService="Photobooth"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#E85C90] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5D2E8E]"
              >
                Pilih Photobooth · Mulai Rp 1.250.000
                <ArrowRight size={15} />
              </HomeBookingTrigger>
            </div>
          </div>

          {/* Card B — Videobooth 360° Slow-Mo with Embedded Live Preview */}
          <div className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#5D2E8E]/25 bg-white shadow-[0_10px_30px_rgba(93,46,142,0.08)]">
            <div>
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#14121A]">
                <video
                  key={activeVideo.src}
                  src={activeVideo.src}
                  autoPlay
                  loop
                  muted={muted}
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/35" />

                <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#5D2E8E]/90 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                  <RotateCw size={12} />
                  {HOME2_COPY.videoboothCard.badge}
                </span>

                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  aria-label={muted ? 'Nyalakan audio video 360' : 'Bisukan audio video 360'}
                  className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-[#E85C90]"
                >
                  {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                </button>

                {/* Clip Switcher Overlay */}
                <div className="absolute right-3.5 bottom-3.5 left-3.5 flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-white">Contoh Video 360°</span>
                  <div className="flex gap-1.5">
                    {CURATED_VIDEOS_360.map((vid, idx) => (
                      <button
                        key={vid.id}
                        type="button"
                        onClick={() => setVideoIdx(idx)}
                        className={`inline-flex h-8 min-w-8 items-center justify-center gap-1 rounded-full px-2.5 text-[11px] font-bold transition-colors ${
                          idx === videoIdx
                            ? 'bg-[#E85C90] text-white'
                            : 'bg-black/60 text-white/80 hover:bg-black/80'
                        }`}
                      >
                        <Play size={10} />
                        {idx + 1}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <h3 className="text-xl font-extrabold text-[#14121A] sm:text-2xl">
                  {HOME2_COPY.videoboothCard.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5B5568]">
                  {HOME2_COPY.videoboothCard.desc}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-[#E5DFEE] pt-5">
                  {HOME2_COPY.videoboothCard.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-[#14121A]">
                      <Check size={16} className="mt-0.5 shrink-0 text-[#5D2E8E]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="px-6 pb-6 sm:px-7 sm:pb-7">
              <HomeBookingTrigger
                initialService="360 Videobooth"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#5D2E8E] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#E85C90]"
              >
                Pilih Videobooth 360° · Mulai Rp 1.250.000
                <ArrowRight size={15} />
              </HomeBookingTrigger>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
