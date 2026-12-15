'use client';

import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import Image from '@/components/OptimizedImage';
import Magnetic from '@/components/home-shared/motion/Magnetic';
import NumberTicker from '@/components/home-shared/motion/NumberTicker';
import HomeBookingTrigger from '@/components/home-shared/HomeBookingTrigger';
import { HERO_COPY, TRUST_STATS } from '@/lib/homepage-data';

export default function Home1Hero() {
  const [phraseIdx, setPhraseIdx] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      setPhraseIdx((i) => (i + 1) % HERO_COPY.rotatingPhrases.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="relative flex min-h-svh flex-col justify-between overflow-hidden bg-[#09090B] pt-28 pb-10 sm:pt-36 sm:pb-14">
      {/* Instant-LCP darkroom photographic backdrop */}
      <div className="absolute inset-0">
        <Image
          src="/komukuna-event/hero-bg.jpg"
          alt="Komukuna Photobooth & 360 Videobooth Experience"
          fill
          priority
          sizes="100vw"
          quality={60}
          className="object-cover opacity-40"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(9,9,11,0.82) 0%, rgba(9,9,11,0.48) 45%, rgba(9,9,11,0.96) 100%)',
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(60% 50% at 50% 35%, rgba(216,195,158,0.09) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Camera Viewfinder Frame Corners */}
      <div className="pointer-events-none absolute inset-5 sm:inset-8 hidden sm:block" aria-hidden="true">
        <span className="home1-corner left-0 top-0 border-l border-t" />
        <span className="home1-corner right-0 top-0 border-r border-t" />
        <span className="home1-corner bottom-0 left-0 border-b border-l" />
        <span className="home1-corner bottom-0 right-0 border-b border-r" />
      </div>

      {/* Top Camera Telemetry Line */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="inline-flex items-center gap-2.5">
            <span className="home1-tally-dot h-2 w-2 rounded-full bg-[#E85C90]" />
            <span className="home1-mono text-[11px] uppercase tracking-[0.2em] text-[#D8C39E]">
              {HERO_COPY.eyebrow}
            </span>
          </div>
          <span className="home1-mono hidden sm:inline text-[11px] tracking-[0.18em] text-[#A19E95]">
            DSLR · 15S PRINT · 360° SLOW-MO
          </span>
        </div>
      </div>

      {/* Center Editorial Statement */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="max-w-4xl">
          <h1 className="home1-serif text-[2.75rem] leading-[1.02] tracking-[-0.02em] text-[#F5F2EB] sm:text-7xl lg:text-[5.5rem]">
            <span className="block font-normal">{HERO_COPY.headlinePrefix}</span>
            <span
              key={phraseIdx}
              className="mt-1 block italic font-medium text-[#D8C39E] transition-opacity duration-500"
            >
              {HERO_COPY.rotatingPhrases[phraseIdx]}
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-relaxed text-[#C9C5BC] sm:text-lg">
            {HERO_COPY.subheadline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Magnetic>
              <HomeBookingTrigger className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#E85C90] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(232,92,144,0.3)] transition-[background-color,transform] duration-200 hover:bg-[#d64a7e] active:scale-[0.98]">
                {HERO_COPY.primaryCta}
                <ArrowUpRight size={17} />
              </HomeBookingTrigger>
            </Magnetic>

            <Magnetic strength={0.16}>
              <a
                href="#portofolio"
                data-cursor="EXPLORE"
                className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-[#F5F2EB]/25 bg-white/[0.03] px-7 py-3.5 text-sm font-medium text-[#F5F2EB] transition-[background-color,border-color,transform] duration-200 hover:border-[#D8C39E] hover:bg-white/[0.08] active:scale-[0.98]"
              >
                {HERO_COPY.secondaryCta}
                <ArrowDownRight size={17} />
              </a>
            </Magnetic>
          </div>
        </div>
      </div>

      {/* Integrated Bottom Trust Stats Bar */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6 sm:gap-8">
          {TRUST_STATS.map((stat) => (
            <div key={stat.id} className="flex flex-col">
              <p className="home1-serif text-3xl font-medium text-[#F5F2EB] sm:text-5xl">
                <NumberTicker value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#D8C39E]">
                {stat.label}
              </p>
              <p className="mt-0.5 hidden text-xs text-[#A19E95] sm:block">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
