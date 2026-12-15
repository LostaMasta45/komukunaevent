'use client';

import { useState } from 'react';
import { Camera, Check, ArrowUpRight } from 'lucide-react';
import Image from '@/components/OptimizedImage';
import Reveal from '@/components/home-shared/motion/Reveal';
import TiltCard from '@/components/home-shared/motion/TiltCard';
import { EXPERIENCE_STORIES, PHOTOBOOTH_FEATURES } from '@/lib/homepage-data';

export default function Home1Services() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = EXPERIENCE_STORIES[activeIdx];

  return (
    <section id="layanan" className="home1-section-defer bg-[#0F0F0F] py-16 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#F596BA]">
              <Camera size={14} className="text-[#E85C90]" />
              01 · Photobooth Unlimited Studio
            </p>
            <h2 className="mt-3 text-[clamp(1.75rem,4.8vw,3.25rem)] font-bold leading-[1.12] tracking-[-0.025em] text-white text-balance">
              Event <span className="text-[#E85C90]">Next Level</span>, bukan sekadar kumpul.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A7A3B2] sm:text-base">
              Cetak 15 detik, kualitas studio DSLR, wajah glowing. Biarkan tamu pulang membawa souvenir fisik terbaik sekaligus soft file digital instan via QR.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:items-center">
          {/* Interactive 5-Step Experience List + 4 Core Specs */}
          <div className="min-w-0 space-y-7 lg:col-span-6">
            <div className="divide-y divide-white/10 border-y border-white/10">
              {EXPERIENCE_STORIES.map((story, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={story.step}
                    type="button"
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    data-cursor="PREVIEW"
                    className={`group flex w-full items-start justify-between gap-3 py-3.5 text-left transition-colors duration-200 ${
                      isActive ? 'text-white' : 'text-[#A7A3B2] hover:text-white'
                    }`}
                  >
                    <div className="flex min-w-0 items-start gap-3.5">
                      <span
                        className={`pt-0.5 text-xs font-bold tabular-nums ${
                          isActive ? 'text-[#E85C90]' : 'text-[#A7A3B2]/60'
                        }`}
                      >
                        {story.step}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold sm:text-base">{story.title}</p>
                        <p
                          className={`mt-1 text-xs leading-relaxed sm:text-sm ${
                            isActive ? 'text-[#D1CDD9]' : 'text-[#A7A3B2]/80'
                          }`}
                        >
                          {story.description}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className={`mt-0.5 shrink-0 transition-transform duration-200 ${
                        isActive ? 'text-[#F596BA] translate-x-0.5 -translate-y-0.5' : 'opacity-30'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              {PHOTOBOOTH_FEATURES.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#16161C] px-4 py-3 text-xs leading-snug text-[#E2DFEA]"
                >
                  <Check size={15} className="mt-0.5 shrink-0 text-[#E85C90]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: 3D Tilt Studio Portrait Frame */}
          <div className="min-w-0 lg:col-span-6">
            <TiltCard maxTilt={5} cursorLabel="STUDIO" className="mx-auto max-w-md lg:ml-auto lg:mr-0">
              <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-white/15 bg-[#16161C] shadow-2xl">
                <Image
                  key={current.src}
                  src={current.src}
                  alt={current.title}
                  fill
                  sizes="(max-width: 768px) 92vw, 448px"
                  quality={72}
                  className="object-cover transition-opacity duration-300"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent p-5 pt-16 sm:p-6">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F596BA]">
                    Tahap {current.step} / 05
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-white sm:text-2xl">{current.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#D1CDD9] sm:text-sm">
                    {current.description}
                  </p>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
