'use client';

import { useState } from 'react';
import { motion, AnimatePresence, type PanInfo } from 'framer-motion';
import { ArrowRight, RefreshCw, Sparkles } from 'lucide-react';
import Image from '@/components/OptimizedImage';
import Magnetic from '@/components/home-shared/motion/Magnetic';
import NumberTicker from '@/components/home-shared/motion/NumberTicker';
import HomeBookingTrigger from '@/components/home-shared/HomeBookingTrigger';
import { CURATED_HERO_POLAROIDS, HERO_COPY, TRUST_STATS } from '@/lib/homepage-data';

export default function Home2Hero() {
  const [deck, setDeck] = useState([...CURATED_HERO_POLAROIDS]);

  const cycleNext = () => {
    setDeck((prev) => {
      const [first, ...rest] = prev;
      return [...rest, first];
    });
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 70 || Math.abs(info.velocity.x) > 350) {
      cycleNext();
    }
  };

  return (
    <section className="relative overflow-x-clip bg-[#FAF9FC] pt-8 pb-14 sm:pt-14 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left 7 Columns — Clean Executive Typography */}
          <div className="min-w-0 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5DFEE] bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#B83267] leading-snug shadow-sm sm:text-xs">
              <Sparkles size={13} className="shrink-0 text-[#E85C90]" />
              <span>{HERO_COPY.eyebrow}</span>
            </div>

            <h1 className="mt-5 text-[clamp(2rem,7vw,4.25rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#14121A] text-balance">
              Tamu pulang membawa{' '}
              <span className="bg-gradient-to-r from-[#E85C90] to-[#5D2E8E] bg-clip-text text-transparent">
                kenangan manis
              </span>{' '}
              yang bisa disentuh.
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#5B5568] sm:mt-5 sm:text-base">
              {HERO_COPY.subheadline}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <Magnetic strength={0.18} className="w-full sm:w-auto">
                <HomeBookingTrigger className="inline-flex min-h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#E85C90] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(232,92,144,0.28)] transition-colors duration-200 hover:bg-[#5D2E8E] active:scale-[0.98]">
                  {HERO_COPY.primaryCta}
                  <ArrowRight size={16} />
                </HomeBookingTrigger>
              </Magnetic>

              <a
                href="#portofolio"
                data-cursor="LOOKBOOK"
                className="inline-flex min-h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#5D2E8E]/30 bg-white px-7 py-3.5 text-sm font-semibold text-[#14121A] transition-colors duration-200 hover:border-[#E85C90] hover:text-[#B83267]"
              >
                {HERO_COPY.secondaryCta}
              </a>
            </div>

            {/* Clean Mobile-Safe 3-Column Stats */}
            <div className="mt-10 grid grid-cols-3 gap-3 border-t border-[#E5DFEE] pt-5 sm:mt-12 sm:gap-8 sm:pt-6">
              {TRUST_STATS.map((stat) => (
                <div key={stat.id} className="min-w-0">
                  <p className="text-2xl font-extrabold tracking-tight text-[#14121A] sm:text-4xl">
                    <NumberTicker value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#B83267] leading-tight sm:text-xs sm:tracking-[0.1em]">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 hidden text-xs text-[#5B5568] sm:block">{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right 5 Columns — Curated Draggable Polaroid Deck */}
          <div className="min-w-0 lg:col-span-5">
            <div className="relative mx-auto flex flex-col items-center px-2">
              <div className="relative h-[375px] w-full max-w-[295px] sm:h-[445px] sm:max-w-[350px]">
                <AnimatePresence initial={false}>
                  {deck.slice(0, 3).map((card, index) => {
                    const isTop = index === 0;
                    return (
                      <motion.div
                        key={card.id}
                        style={{ zIndex: 30 - index }}
                        initial={{ scale: 0.94, opacity: 0.7 }}
                        animate={{
                          scale: 1 - index * 0.04,
                          y: index * 10,
                          rotate: card.rotate,
                          opacity: 1,
                        }}
                        exit={{ x: 200, opacity: 0, rotate: 10 }}
                        transition={{ type: 'spring', stiffness: 280, damping: 26 }}
                        drag={isTop ? 'x' : false}
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.7}
                        onDragEnd={isTop ? handleDragEnd : undefined}
                        whileDrag={{ scale: 1.02, cursor: 'grabbing' }}
                        data-cursor={isTop ? 'DRAG' : undefined}
                        className={`home2-polaroid-shadow absolute inset-0 rounded-2xl border border-[#E5DFEE] bg-white p-3 pb-4 sm:p-3.5 sm:pb-5 ${
                          isTop ? 'cursor-grab touch-pan-y' : 'pointer-events-none'
                        }`}
                      >
                        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#F3EFF7]">
                          <Image
                            src={card.src}
                            alt={card.caption}
                            fill
                            priority={card.id === 'p-pambudi'}
                            sizes="(max-width: 639px) 280px, 330px"
                            quality={72}
                            draggable={false}
                            className="pointer-events-none select-none object-cover"
                          />
                        </div>
                        <div className="mt-3 flex items-end justify-between gap-2 px-0.5">
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-[#14121A] sm:text-base">
                              {card.caption}
                            </p>
                            <p className="truncate text-[11px] text-[#5B5568]">{card.meta}</p>
                          </div>
                          <span className="shrink-0 text-[10px] font-bold uppercase tracking-[0.12em] text-[#5D2E8E] tabular-nums">
                            0{CURATED_HERO_POLAROIDS.findIndex((c) => c.id === card.id) + 1}/04
                          </span>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
                <span className="text-xs text-[#5B5568]">Geser kartu foto atau</span>
                <button
                  type="button"
                  onClick={cycleNext}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#E5DFEE] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#5D2E8E] shadow-sm transition-colors hover:border-[#E85C90] hover:text-[#B83267]"
                >
                  <RefreshCw size={12} />
                  Foto Berikutnya
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
