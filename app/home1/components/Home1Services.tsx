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
    <section id="layanan" className="home1-section-defer bg-[#09090B] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="home1-mono inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#D8C39E]">
              <Camera size={14} className="text-[#E85C90]" />
              01 · Photobooth Unlimited Studio
            </p>
            <h2 className="home1-serif mt-4 text-4xl leading-[1.08] text-[#F5F2EB] sm:text-6xl">
              Event <span className="italic text-[#D8C39E]">Next Level</span>, bukan sekadar kumpul.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#A19E95] sm:text-lg">
              Cetak 15 detik, kualitas studio DSLR, wajah glowing. Biarkan tamu pulang membawa souvenir fisik terbaik sekaligus soft file digital instan via QR.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left: Interactive 5-Step Experience List + 4 Core Specs */}
          <div className="lg:col-span-6 space-y-8">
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
                    className={`group flex w-full items-start justify-between gap-4 py-4 text-left transition-colors duration-200 ${
                      isActive ? 'text-[#F5F2EB]' : 'text-[#A19E95] hover:text-[#F5F2EB]'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`home1-mono pt-1 text-xs ${
                          isActive ? 'text-[#E85C90]' : 'text-[#A19E95]/60'
                        }`}
                      >
                        {story.step}
                      </span>
                      <div>
                        <p className="text-base font-semibold sm:text-lg">{story.title}</p>
                        <p
                          className={`mt-1 text-sm leading-relaxed transition-opacity duration-200 ${
                            isActive ? 'text-[#C9C5BC] opacity-100' : 'text-[#A19E95]/75 opacity-80'
                          }`}
                        >
                          {story.description}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className={`mt-1 shrink-0 transition-transform duration-200 ${
                        isActive ? 'text-[#D8C39E] translate-x-0.5 -translate-y-0.5' : 'opacity-30'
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
                  className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#111115] px-4 py-3 text-xs text-[#D6D3CB]"
                >
                  <Check size={15} className="mt-0.5 shrink-0 text-[#E85C90]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: 3D Tilt Studio Portrait Frame */}
          <div className="lg:col-span-6">
            <TiltCard maxTilt={5} cursorLabel="STUDIO" className="mx-auto max-w-md lg:ml-auto lg:mr-0">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] border border-white/15 bg-[#111115] shadow-2xl">
                <Image
                  key={current.src}
                  src={current.src}
                  alt={current.title}
                  fill
                  sizes="(max-width: 768px) 92vw, 448px"
                  quality={72}
                  className="object-cover transition-opacity duration-300"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent p-6 pt-16">
                  <span className="home1-mono text-[11px] uppercase tracking-[0.2em] text-[#D8C39E]">
                    FRAME {current.step} / 05
                  </span>
                  <h3 className="home1-serif mt-1 text-3xl text-white">{current.title}</h3>
                  <p className="mt-1.5 text-sm text-[#D6D3CB]">{current.description}</p>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
