'use client';

import { useState } from 'react';
import { Camera, Check, MoveHorizontal } from 'lucide-react';
import Image from '@/components/OptimizedImage';
import Reveal from '@/components/home-shared/motion/Reveal';
import { EXPERIENCE_STORIES, PHOTOBOOTH_FEATURES } from '@/lib/homepage-data';

export default function Home2Services() {
  const [splitPct, setSplitPct] = useState(50);
  const [selectedStory, setSelectedStory] = useState(0);

  return (
    <section id="layanan" className="home2-section-defer bg-[#FAF9FC] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <Reveal>
          <div className="grid gap-5 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#B83267]">
                <Camera size={14} className="text-[#E85C90]" /> Photobooth Studio
              </p>
              <h2 className="mt-2.5 text-[clamp(1.75rem,4.8vw,3.15rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#14121A] text-balance">
                Cetak 15 Detik. Kualitas Studio.{' '}
                <span className="text-[#E85C90]">Wajah Glowing.</span>
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#5B5568] sm:text-base lg:col-span-5">
              Apapun acaranya—Wedding, Corporate Gathering, Wisuda, atau Sweet 17th—kami bantu ciptakan antrean seru dan souvenir cetak premium yang disimpan tamu bertahun-tahun.
            </p>
          </div>
        </Reveal>

        {/* Interactive Drag-to-Compare Slider using Curated Pambudi & Atikah Studio Pair */}
        <div className="mt-10 grid items-center gap-8 lg:mt-12 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-6">
            <div className="rounded-3xl border border-[#E5DFEE] bg-white p-3 sm:p-4 shadow-sm">
              <div
                data-cursor="SLIDE"
                className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#F3EFF7] select-none"
              >
                <Image
                  src="/komukuna-event/process/hasil-template12.png"
                  alt="Hasil Template Custom Pambudi & Atikah"
                  fill
                  sizes="(max-width: 768px) 92vw, 520px"
                  quality={75}
                  className="object-cover"
                />

                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
                >
                  <Image
                    src="/komukuna-event/process/hasil-raw12.jpg"
                    alt="Foto Asli Kamera DSLR Studio"
                    fill
                    sizes="(max-width: 768px) 92vw, 520px"
                    quality={75}
                    className="object-cover"
                  />
                </div>

                <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-[#0F0F0F]/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-white">
                  Foto Raw DSLR
                </span>
                <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-[#E85C90]/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-white">
                  Template Custom
                </span>

                <div
                  aria-hidden="true"
                  style={{ left: `${splitPct}%` }}
                  className="pointer-events-none absolute inset-y-0 -ml-px w-0.5 bg-white shadow"
                >
                  <div className="absolute top-1/2 -left-4 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5DFEE] bg-white text-[#5D2E8E] shadow-lg">
                    <MoveHorizontal size={15} />
                  </div>
                </div>

                <input
                  type="range"
                  min={10}
                  max={90}
                  value={splitPct}
                  onChange={(e) => setSplitPct(Number(e.target.value))}
                  aria-label="Geser untuk membandingkan foto asli DSLR dan hasil template custom"
                  className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
                />
              </div>
              <p className="mt-3 text-center text-xs text-[#5B5568]">
                Geser kiri / kanan untuk bandingkan <strong>Foto Raw DSLR</strong> vs{' '}
                <strong>Template Custom</strong>
              </p>
            </div>
          </div>

          <div className="min-w-0 space-y-5 lg:col-span-6">
            <ul className="grid gap-3 sm:grid-cols-2">
              {PHOTOBOOTH_FEATURES.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 rounded-2xl border border-[#E5DFEE] bg-white p-4 text-xs font-medium text-[#14121A] sm:text-sm"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E85C90]/15 text-[#B83267]">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span className="leading-snug">{feat}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-3xl border border-[#E5DFEE] bg-white p-5 sm:p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5D2E8E]">
                5 Momen Pengalaman Tamu
              </p>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {EXPERIENCE_STORIES.map((story, idx) => (
                  <button
                    key={story.step}
                    type="button"
                    onClick={() => setSelectedStory(idx)}
                    className={`min-h-9 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      selectedStory === idx
                        ? 'bg-[#5D2E8E] text-white'
                        : 'border border-[#E5DFEE] bg-[#FAF9FC] text-[#5B5568] hover:text-[#14121A]'
                    }`}
                  >
                    {story.step} · {story.title}
                  </button>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-3.5 rounded-2xl bg-[#F3EFF7] p-3.5 sm:gap-4 sm:p-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#E5DFEE] sm:h-20 sm:w-20">
                  <Image
                    src={EXPERIENCE_STORIES[selectedStory].src}
                    alt={EXPERIENCE_STORIES[selectedStory].title}
                    fill
                    sizes="80px"
                    quality={65}
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-[#14121A] sm:text-lg">
                    {EXPERIENCE_STORIES[selectedStory].title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5B5568]">
                    {EXPERIENCE_STORIES[selectedStory].description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
