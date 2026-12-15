'use client';

import { useState } from 'react';
import { motion, AnimatePresence, type PanInfo } from 'framer-motion';
import { ArrowRight, RefreshCw, Sparkles } from 'lucide-react';
import Image from '@/components/OptimizedImage';
import Magnetic from '@/components/home-shared/motion/Magnetic';
import NumberTicker from '@/components/home-shared/motion/NumberTicker';
import HomeBookingTrigger from '@/components/home-shared/HomeBookingTrigger';
import { HERO_COPY, TRUST_STATS } from '@/lib/homepage-data';

const POLAROID_CARDS = [
  {
    id: 'p1',
    src: '/komukuna-event/process/exp-quality.jpg',
    caption: 'Studio Glow · Cetak 15 Detik',
    meta: 'Wedding & Gala · 4R Unlimited',
    rotate: -3.5,
  },
  {
    id: 'p2',
    src: '/komukuna-event/process/hasil-cetak1.jpg',
    caption: 'Fitrah & Okta Wedding',
    meta: 'Custom Frame · Jombang',
    rotate: 3,
  },
  {
    id: 'p3',
    src: '/komukuna-event/process/exp-crowd.JPG',
    caption: 'Crowd Magnet Booth',
    meta: 'Antrean Seru Sepanjang Acara',
    rotate: -2,
  },
  {
    id: 'p4',
    src: '/komukuna-event/process/hasil-cetak5.jpg',
    caption: 'Rafi & Zula Celebration',
    meta: 'Soft File Instan via QR',
    rotate: 2.5,
  },
];

export default function Home2Hero() {
  const [deck, setDeck] = useState(POLAROID_CARDS);

  const cycleNext = () => {
    setDeck((prev) => {
      const [first, ...rest] = prev;
      return [...rest, first];
    });
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 75 || Math.abs(info.velocity.x) > 350) {
      cycleNext();
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#F6F2EA] pt-10 pb-16 sm:pt-16 sm:pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left 7 Columns — Warm Editorial Typography */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E2D9C8] bg-[#FDFBF7] px-4 py-1.5 text-xs font-medium text-[#8E244D]">
              <Sparkles size={13} />
              <span>{HERO_COPY.eyebrow}</span>
            </div>

            <h1 className="home2-serif mt-6 text-[3.15rem] leading-[0.98] tracking-[-0.02em] text-[#1C1917] sm:text-7xl lg:text-[5.25rem]">
              Tamu pulang membawa{' '}
              <span className="italic text-[#8E244D]">kenangan manis</span> yang bisa disentuh.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#635C54] sm:text-lg">
              {HERO_COPY.subheadline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Magnetic strength={0.18}>
                <HomeBookingTrigger className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#1C1917] px-7 py-3.5 text-sm font-semibold text-[#FDFBF7] transition-colors duration-200 hover:bg-[#8E244D] active:scale-[0.98]">
                  {HERO_COPY.primaryCta}
                  <ArrowRight size={16} />
                </HomeBookingTrigger>
              </Magnetic>

              <a
                href="#portofolio"
                data-cursor="LOOKBOOK"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#1C1917]/25 bg-[#FDFBF7] px-7 py-3.5 text-sm font-semibold text-[#1C1917] transition-colors duration-200 hover:border-[#8E244D] hover:text-[#8E244D]"
              >
                {HERO_COPY.secondaryCta}
              </a>
            </div>

            {/* Editorial Hairline Stats */}
            <div className="mt-12 grid grid-cols-3 gap-4 border-t border-[#E2D9C8] pt-6 sm:gap-8">
              {TRUST_STATS.map((stat) => (
                <div key={stat.id}>
                  <p className="home2-serif text-4xl text-[#1C1917] sm:text-5xl">
                    <NumberTicker value={stat.value} suffix={stat.suffix} />
                  </p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#8E244D]">
                    {stat.label}
                  </p>
                  <p className="mt-0.5 hidden text-xs text-[#635C54] sm:block">{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right 5 Columns — Interactive Draggable Polaroid Deck */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto flex flex-col items-center">
              <div className="relative h-[420px] w-full max-w-[330px] sm:h-[460px] sm:max-w-[360px]">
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
                        exit={{ x: 240, opacity: 0, rotate: 12 }}
                        transition={{ type: 'spring', stiffness: 280, damping: 26 }}
                        drag={isTop ? 'x' : false}
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.75}
                        onDragEnd={isTop ? handleDragEnd : undefined}
                        whileDrag={{ scale: 1.02, cursor: 'grabbing' }}
                        data-cursor={isTop ? 'DRAG' : undefined}
                        className={`home2-polaroid-shadow absolute inset-0 rounded-2xl border border-[#E2D9C8] bg-[#FDFBF7] p-3.5 pb-5 ${
                          isTop ? 'cursor-grab touch-pan-y' : 'pointer-events-none'
                        }`}
                      >
                        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#EFE9DC]">
                          <Image
                            src={card.src}
                            alt={card.caption}
                            fill
                            priority={card.id === 'p1'}
                            sizes="(max-width: 639px) 310px, 340px"
                            quality={72}
                            draggable={false}
                            className="select-none object-cover pointer-events-none"
                          />
                        </div>
                        <div className="mt-3.5 flex items-end justify-between gap-2 px-1">
                          <div>
                            <p className="home2-serif text-xl leading-none text-[#1C1917]">
                              {card.caption}
                            </p>
                            <p className="mt-1 text-[11px] text-[#635C54]">{card.meta}</p>
                          </div>
                          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8E244D]">
                            0{POLAROID_CARDS.findIndex((c) => c.id === card.id) + 1}/04
                          </span>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <span className="text-xs text-[#635C54]">
                  Geser kartu Polaroid atau klik tombol
                </span>
                <button
                  type="button"
                  onClick={cycleNext}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E2D9C8] bg-[#FDFBF7] px-3.5 py-1.5 text-xs font-semibold text-[#1C1917] transition-colors hover:border-[#8E244D] hover:text-[#8E244D]"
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
