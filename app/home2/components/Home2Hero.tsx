'use client';

import { useState } from 'react';
import { ArrowDownRight, ArrowRight, Sparkles } from 'lucide-react';
import Image from '@/components/OptimizedImage';
import Magnetic from '@/components/home-shared/motion/Magnetic';
import HomeBookingTrigger from '@/components/home-shared/HomeBookingTrigger';
import { HOME2_COPY, HOME2_LOOKBOOK_CARDS } from '@/lib/homepage-data';

export default function Home2Hero() {
  const [hoveredIdx, setHoveredIdx] = useState<number>(0);

  return (
    <section className="home2-dot-bg relative overflow-x-clip bg-[#FAF9FC] pt-10 pb-14 sm:pt-16 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Centered Editorial Magazine Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5DFEE] bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#B83267] shadow-sm sm:text-xs">
            <Sparkles size={13} className="shrink-0 text-[#E85C90]" />
            <span>{HOME2_COPY.eyebrow}</span>
          </div>

          <h1 className="mt-5 text-[clamp(2rem,6.6vw,4.15rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#14121A] text-balance">
            {HOME2_COPY.headlineStart}{' '}
            <span className="bg-gradient-to-r from-[#E85C90] to-[#5D2E8E] bg-clip-text text-transparent">
              {HOME2_COPY.headlineAccent}
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#5B5568] sm:mt-5 sm:text-base lg:text-lg">
            {HOME2_COPY.subheadline}
          </p>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Magnetic strength={0.14} className="w-full sm:w-auto">
              <HomeBookingTrigger className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#E85C90] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(232,92,144,0.26)] transition-colors hover:bg-[#5D2E8E] active:scale-[0.98] sm:w-auto">
                {HOME2_COPY.primaryCta}
                <ArrowRight size={16} />
              </HomeBookingTrigger>
            </Magnetic>

            <a
              href="#harga"
              data-cursor="PRICELIST"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-[#D8CFE6] bg-white px-7 py-3.5 text-sm font-semibold text-[#14121A] transition-colors hover:border-[#5D2E8E] hover:text-[#5D2E8E] sm:w-auto"
            >
              {HOME2_COPY.secondaryCta}
              <ArrowDownRight size={16} />
            </a>
          </div>

          <p className="mt-6 text-xs font-medium text-[#5B5568] sm:text-sm">
            {HOME2_COPY.inlineProof}
          </p>
        </div>

        {/* Interactive 4-Card Lookbook Strip — 2x2 on Mobile, Hover-Expand Accordion on Desktop */}
        <div className="mt-10 sm:mt-14">
          {/* Mobile & Tablet Clean 2x2 Editorial Grid */}
          <div className="grid grid-cols-2 gap-3 lg:hidden">
            {HOME2_LOOKBOOK_CARDS.map((card, idx) => (
              <a
                key={card.id}
                href="#galeri"
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#E5DFEE] bg-white shadow-sm"
              >
                <Image
                  src={card.src}
                  alt={card.title}
                  fill
                  priority={idx < 2}
                  sizes="(max-width: 639px) 46vw, 44vw"
                  quality={72}
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14121A]/90 via-[#14121A]/35 to-transparent p-3 pt-10">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#F596BA]">
                    {card.category}
                  </p>
                  <p className="mt-0.5 truncate text-xs font-bold text-white sm:text-sm">
                    {card.title}
                  </p>
                </div>
              </a>
            ))}
          </div>

          {/* Desktop Interactive Hover-Expand 4-Panel Lookbook */}
          <div className="hidden h-[430px] gap-3 lg:flex">
            {HOME2_LOOKBOOK_CARDS.map((card, idx) => {
              const expanded = hoveredIdx === idx;
              return (
                <a
                  key={card.id}
                  href="#galeri"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onFocus={() => setHoveredIdx(idx)}
                  data-cursor="LOOKBOOK"
                  style={{ flexGrow: expanded ? 2.1 : 1 }}
                  className="group relative flex-1 basis-0 overflow-hidden rounded-3xl border border-[#E5DFEE] bg-white shadow-[0_14px_40px_rgba(20,18,26,0.08)] transition-[flex-grow] duration-500 ease-out"
                >
                  <Image
                    src={card.src}
                    alt={card.title}
                    fill
                    priority={idx < 2}
                    sizes="(max-width: 1280px) 32vw, 420px"
                    quality={75}
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14121A]/85 via-[#14121A]/15 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <span className="inline-block rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[#5D2E8E]">
                      {card.category}
                    </span>
                    <p className="mt-2.5 text-lg font-extrabold text-white">{card.title}</p>
                    <p
                      className={`mt-1 text-xs text-white/85 transition-opacity duration-300 ${
                        expanded ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      {card.detail}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
