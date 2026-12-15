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
    <section className="relative flex min-h-svh flex-col justify-between overflow-hidden bg-[#0F0F0F] pt-24 pb-10 sm:pt-32 sm:pb-14">
      {/* Instant-LCP photographic backdrop */}
      <div className="absolute inset-0">
        <Image
          src="/komukuna-event/hero-bg.jpg"
          alt="Komukuna Photobooth & 360 Videobooth Experience"
          fill
          priority
          sizes="100vw"
          quality={60}
          className="object-cover opacity-35"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(15,15,15,0.85) 0%, rgba(15,15,15,0.52) 45%, rgba(15,15,15,0.98) 100%)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(55% 45% at 72% 28%, rgba(93,46,142,0.28) 0%, transparent 70%), radial-gradient(45% 40% at 24% 62%, rgba(232,92,144,0.16) 0%, transparent 70%)',
          }}
        />
      </div>

      {/* Camera Viewfinder Corners (Desktop only) */}
      <div className="pointer-events-none absolute inset-6 hidden lg:block" aria-hidden="true">
        <span className="home1-corner left-0 top-0 border-l border-t" />
        <span className="home1-corner right-0 top-0 border-r border-t" />
        <span className="home1-corner bottom-0 left-0 border-b border-l" />
        <span className="home1-corner bottom-0 right-0 border-b border-r" />
      </div>

      {/* Top Status Bar */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
          <div className="inline-flex items-center gap-2">
            <span className="home1-tally-dot h-2 w-2 shrink-0 rounded-full bg-[#E85C90]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F596BA] leading-snug sm:text-xs">
              {HERO_COPY.eyebrow}
            </span>
          </div>
          <span className="hidden text-xs font-medium tracking-[0.1em] text-[#A7A3B2] md:inline">
            DSLR Studio · Cetak 15 Detik · 360° Slow-Mo
          </span>
        </div>
      </div>

      {/* Main Editorial Headline */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-6xl px-4 py-10 sm:px-8 sm:py-14">
        <div className="max-w-4xl">
          <h1 className="text-[clamp(2rem,7.2vw,4.75rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white text-balance">
            <span className="block">{HERO_COPY.headlinePrefix}</span>
            <span
              key={phraseIdx}
              className="mt-1 block bg-gradient-to-r from-[#F596BA] via-[#E85C90] to-[#B695F5] bg-clip-text text-transparent transition-opacity duration-300"
            >
              {HERO_COPY.rotatingPhrases[phraseIdx]}
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#D1CDD9] sm:mt-6 sm:text-lg">
            {HERO_COPY.subheadline}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Magnetic className="w-full sm:w-auto">
              <HomeBookingTrigger className="inline-flex min-h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#E85C90] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(232,92,144,0.3)] transition-[background-color,transform] duration-200 hover:bg-[#d64a7e] active:scale-[0.98]">
                {HERO_COPY.primaryCta}
                <ArrowUpRight size={17} />
              </HomeBookingTrigger>
            </Magnetic>

            <Magnetic strength={0.16} className="w-full sm:w-auto">
              <a
                href="#portofolio"
                data-cursor="EXPLORE"
                className="inline-flex min-h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white transition-[background-color,border-color,transform] duration-200 hover:border-[#F596BA] hover:bg-white/[0.08] active:scale-[0.98]"
              >
                {HERO_COPY.secondaryCta}
                <ArrowDownRight size={17} />
              </a>
            </Magnetic>
          </div>
        </div>
      </div>

      {/* Bottom Trust Metrics Bar — Impeccable Mobile Scaling */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-8">
        <div className="grid grid-cols-3 gap-3 border-t border-white/10 pt-5 sm:gap-8 sm:pt-6">
          {TRUST_STATS.map((stat) => (
            <div key={stat.id} className="min-w-0">
              <p className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                <NumberTicker value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#F596BA] leading-tight sm:text-xs sm:tracking-[0.12em]">
                {stat.label}
              </p>
              <p className="mt-0.5 hidden text-xs text-[#A7A3B2] sm:block">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
