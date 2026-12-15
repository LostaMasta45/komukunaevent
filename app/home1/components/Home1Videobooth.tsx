'use client';

import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Play, RotateCw, Volume2, VolumeX } from 'lucide-react';
import HomeBookingTrigger from '@/components/home-shared/HomeBookingTrigger';
import { CURATED_VIDEOS_360, HOME1_COPY } from '@/lib/homepage-data';

export default function Home1Videobooth() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [muted, setMuted] = useState(true);
  const activeVideo = CURATED_VIDEOS_360[activeIdx] ?? CURATED_VIDEOS_360[0];

  return (
    <section id="videobooth" className="border-t border-white/10 bg-[#131119] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 5 Cols — Interactive 9:16 360° Theater */}
          <div className="min-w-0 lg:col-span-5">
            <div className="mx-auto max-w-[320px] sm:max-w-[350px]">
              <div className="relative aspect-[9/16] overflow-hidden rounded-[28px] border border-white/15 bg-[#0A090F] shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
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

                <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/70 to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 to-transparent" />

                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-[11px] font-semibold text-[#F596BA] backdrop-blur-sm">
                    <RotateCw size={12} />
                    360° Live Reel
                  </span>
                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    aria-label={muted ? 'Nyalakan suara video' : 'Bisukan suara video'}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-colors hover:bg-[#E85C90]"
                  >
                    {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                  </button>
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-xs font-semibold text-white">
                    Clip 0{activeIdx + 1} · Videobooth 360° Komukuna
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#D1CDD9]">
                    Slow-mo + musik + kirim QR langsung
                  </p>
                </div>
              </div>

              {/* 4-Reel Switcher */}
              <div className="mt-3.5 grid grid-cols-4 gap-2">
                {CURATED_VIDEOS_360.map((vid, idx) => {
                  const active = idx === activeIdx;
                  return (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={`inline-flex min-h-11 items-center justify-center gap-1 rounded-xl border text-xs font-semibold transition-colors ${
                        active
                          ? 'border-[#E85C90] bg-[#E85C90]/20 text-white'
                          : 'border-white/10 bg-white/[0.03] text-[#A7A3B2] hover:border-white/25 hover:text-white'
                      }`}
                    >
                      <Play size={11} className={active ? 'text-[#F596BA]' : ''} />
                      0{idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 7 Cols — Fresh 360° Narrative & Specs */}
          <div className="min-w-0 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B695F5]">
              {HOME1_COPY.videoEyebrow}
            </p>
            <h2 className="mt-2 text-[clamp(1.65rem,4.5vw,2.85rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-white text-balance">
              {HOME1_COPY.videoHeading}
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#D1CDD9] sm:text-base">
              {HOME1_COPY.videoSub}
            </p>

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {HOME1_COPY.videoBullets.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-[#181520] p-4 text-sm text-white/90"
                >
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#E85C90]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <HomeBookingTrigger
                initialService="360 Videobooth"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#5D2E8E] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#E85C90] sm:w-auto"
              >
                Tanya Paket Videobooth 360°
                <ArrowUpRight size={16} />
              </HomeBookingTrigger>
              <a
                href="#harga"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-[#D1CDD9] transition-colors hover:border-[#F596BA] hover:text-white sm:w-auto"
              >
                Mulai Rp 1.250.000 / 2 Jam
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
