'use client';

import { ArrowDownRight, ArrowUpRight, Sparkles } from 'lucide-react';
import Image from '@/components/OptimizedImage';
import Magnetic from '@/components/home-shared/motion/Magnetic';
import NumberTicker from '@/components/home-shared/motion/NumberTicker';
import HomeBookingTrigger from '@/components/home-shared/HomeBookingTrigger';
import { HOME1_COPY, HOME1_HERO_WALL } from '@/lib/homepage-data';

const COL_A = [HOME1_HERO_WALL[0], HOME1_HERO_WALL[1], HOME1_HERO_WALL[2]];
const COL_B = [HOME1_HERO_WALL[3], HOME1_HERO_WALL[4], HOME1_HERO_WALL[5]];

export default function Home1Hero() {
  return (
    <section className="home1-grid-bg relative overflow-hidden bg-[#0F0F0F] pt-24 pb-14 sm:pt-28 sm:pb-20">
      {/* Stage Ambient Glow — Brand Purple & Pink only, no legacy hero-bg.jpg */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(50% 45% at 18% 22%, rgba(93,46,142,0.34) 0%, transparent 70%), radial-gradient(45% 40% at 82% 72%, rgba(232,92,144,0.2) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left 7 Columns — Direct Event-Director Copy */}
          <div className="min-w-0 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E85C90]/30 bg-[#E85C90]/10 px-3.5 py-1.5 text-[11px] font-semibold text-[#F596BA] sm:text-xs">
              <Sparkles size={13} className="shrink-0 text-[#E85C90]" />
              <span>{HOME1_COPY.eyebrow}</span>
            </div>

            <h1 className="mt-5 text-[clamp(2rem,6.8vw,4.1rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-white text-balance">
              <span className="block">{HOME1_COPY.headlineTop}</span>
              <span className="mt-1 block bg-gradient-to-r from-[#F596BA] via-[#E85C90] to-[#B695F5] bg-clip-text text-transparent">
                {HOME1_COPY.headlineAccent}
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#D1CDD9] sm:text-base lg:text-lg">
              {HOME1_COPY.subheadline}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
              <Magnetic className="w-full sm:w-auto">
                <HomeBookingTrigger className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#E85C90] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(232,92,144,0.3)] transition-colors hover:bg-[#d64a7e] active:scale-[0.98] sm:w-auto">
                  {HOME1_COPY.primaryCta}
                  <ArrowUpRight size={17} />
                </HomeBookingTrigger>
              </Magnetic>

              <Magnetic strength={0.14} className="w-full sm:w-auto">
                <a
                  href="#harga"
                  data-cursor="PRICELIST"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#B695F5] hover:bg-white/[0.08] active:scale-[0.98] sm:w-auto"
                >
                  {HOME1_COPY.secondaryCta}
                  <ArrowDownRight size={17} />
                </a>
              </Magnetic>
            </div>

            {/* Proof Metrics Bar */}
            <div className="mt-9 grid grid-cols-3 gap-3 border-t border-white/10 pt-5 sm:mt-11 sm:gap-6 sm:pt-6">
              {HOME1_COPY.stats.map((stat) => (
                <div key={stat.id} className="min-w-0">
                  <p className="text-2xl font-extrabold tracking-tight text-white tabular-nums sm:text-3xl lg:text-4xl">
                    <NumberTicker value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#F596BA] leading-tight sm:text-xs">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 hidden text-xs text-[#A7A3B2] sm:block">{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right 5 Columns — Mobile 2x2 Crisp Grid / Desktop Dual-Column Kinetic Photo Wall */}
          <div className="min-w-0 lg:col-span-5">
            {/* Mobile & Tablet Clean 2x2 Grid */}
            <div className="grid grid-cols-2 gap-3 lg:hidden">
              {HOME1_HERO_WALL.slice(0, 4).map((photo, idx) => (
                <div
                  key={photo.id}
                  className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-[#16141C]"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    priority={idx < 2}
                    sizes="(max-width: 639px) 46vw, 44vw"
                    quality={70}
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F0F0F]/90 via-[#0F0F0F]/35 to-transparent p-2.5 pt-8">
                    <span className="inline-block rounded-full bg-black/55 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
                      {photo.tag}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Kinetic Opposing Filmstrip Columns */}
            <div className="home1-wall-group relative hidden h-[560px] overflow-hidden rounded-3xl border border-white/10 bg-[#14121B]/80 p-3 lg:block">
              <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-16 bg-gradient-to-b from-[#0F0F0F] to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-16 bg-gradient-to-t from-[#0F0F0F] to-transparent" />

              <div className="grid h-full grid-cols-2 gap-3">
                <div className="home1-wall-up flex flex-col gap-3">
                  {[...COL_A, ...COL_A].map((photo, idx) => (
                    <div
                      key={`a-${photo.id}-${idx}`}
                      className="relative aspect-[4/5] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[#1A1722]"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        priority={idx < 2}
                        sizes="240px"
                        quality={72}
                        className="object-cover"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F0F0F]/85 to-transparent p-2.5 pt-7">
                        <span className="inline-block rounded-full bg-black/60 px-2.5 py-0.5 text-[10px] font-semibold text-[#F596BA]">
                          {photo.tag}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="home1-wall-down flex flex-col gap-3">
                  {[...COL_B, ...COL_B].map((photo, idx) => (
                    <div
                      key={`b-${photo.id}-${idx}`}
                      className="relative aspect-[4/5] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[#1A1722]"
                    >
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="240px"
                        quality={72}
                        className="object-cover"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F0F0F]/85 to-transparent p-2.5 pt-7">
                        <span className="inline-block rounded-full bg-black/60 px-2.5 py-0.5 text-[10px] font-semibold text-[#B695F5]">
                          {photo.tag}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
