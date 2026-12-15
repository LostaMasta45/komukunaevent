'use client';

import { useState } from 'react';
import { Camera, Check, MoveHorizontal } from 'lucide-react';
import Image from '@/components/OptimizedImage';
import Reveal from '@/components/home-shared/motion/Reveal';
import { EXPERIENCE_STORIES, PHOTOBOOTH_FEATURES } from '@/lib/homepage-data';

export default function Home2Services() {
  const [splitPct, setSplitPct] = useState(52);
  const [selectedStory, setSelectedStory] = useState(0);

  return (
    <section id="layanan" className="home2-section-defer bg-[#F6F2EA] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#8E244D]">
                <Camera size={14} /> Photobooth Studio
              </p>
              <h2 className="home2-serif mt-3 text-4xl leading-[1.02] text-[#1C1917] sm:text-6xl">
                Cetak 15 Detik. Kualitas Studio.{' '}
                <span className="italic text-[#8E244D]">Wajah Glowing.</span>
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#635C54] sm:text-base lg:col-span-5">
              Apapun acaranya—Wedding, Corporate Gathering, Wisuda, atau Sweet 17th—kami bantu ciptakan antrean seru dan souvenir cetak premium yang disimpan tamu bertahun-tahun.
            </p>
          </div>
        </Reveal>

        {/* Interactive Drag-to-Compare Slider: Raw Studio vs Custom Template */}
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="rounded-[2rem] border border-[#E2D9C8] bg-[#FDFBF7] p-3.5 shadow-sm">
              <div
                data-cursor="SLIDE"
                className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.4rem] bg-[#EFE9DC] select-none"
              >
                {/* Bottom layer: Custom Template */}
                <Image
                  src="/komukuna-event/process/hasil-template1.jpg"
                  alt="Hasil Template Custom Komukuna"
                  fill
                  sizes="(max-width: 768px) 92vw, 520px"
                  quality={74}
                  className="object-cover"
                />

                {/* Top clipped layer: Raw DSLR Photo */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
                >
                  <Image
                    src="/komukuna-event/process/hasil-raw1.jpg"
                    alt="Foto Asli Kamera DSLR Studio"
                    fill
                    sizes="(max-width: 768px) 92vw, 520px"
                    quality={74}
                    className="object-cover"
                  />
                </div>

                {/* Labels */}
                <span className="pointer-events-none absolute left-3.5 top-3.5 rounded-full bg-[#1C1917]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FDFBF7]">
                  Foto Raw DSLR
                </span>
                <span className="pointer-events-none absolute right-3.5 top-3.5 rounded-full bg-[#8E244D]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FDFBF7]">
                  Template Custom
                </span>

                {/* Divider Handle */}
                <div
                  aria-hidden="true"
                  style={{ left: `${splitPct}%` }}
                  className="pointer-events-none absolute inset-y-0 -ml-px w-0.5 bg-[#FDFBF7] shadow"
                >
                  <div className="absolute top-1/2 -left-4 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#E2D9C8] bg-[#FDFBF7] text-[#1C1917] shadow-lg">
                    <MoveHorizontal size={15} />
                  </div>
                </div>

                {/* Native accessible range slider overlay (touch, mouse, keyboard!) */}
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
              <p className="mt-3 text-center text-xs text-[#635C54]">
                Geser kiri / kanan untuk membandingkan <strong>File Raw DSLR</strong> vs{' '}
                <strong>Hasil Template Custom</strong>
              </p>
            </div>
          </div>

          {/* Right: 4 Core Features + 5 Experience Index Cards */}
          <div className="lg:col-span-6 space-y-6">
            <ul className="grid gap-3 sm:grid-cols-2">
              {PHOTOBOOTH_FEATURES.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 rounded-2xl border border-[#E2D9C8] bg-[#FDFBF7] p-4 text-sm text-[#1C1917]"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#8E244D]/12 text-[#8E244D]">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span className="leading-snug">{feat}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-3xl border border-[#E2D9C8] bg-[#FDFBF7] p-5 sm:p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8E244D]">
                5 Momen Pengalaman Tamu
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {EXPERIENCE_STORIES.map((story, idx) => (
                  <button
                    key={story.step}
                    type="button"
                    onClick={() => setSelectedStory(idx)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      selectedStory === idx
                        ? 'bg-[#1C1917] text-[#FDFBF7]'
                        : 'border border-[#E2D9C8] bg-[#F6F2EA] text-[#635C54] hover:text-[#1C1917]'
                    }`}
                  >
                    {story.step} · {story.title}
                  </button>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-4 rounded-2xl bg-[#F6F2EA] p-4">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#E2D9C8]">
                  <Image
                    src={EXPERIENCE_STORIES[selectedStory].src}
                    alt={EXPERIENCE_STORIES[selectedStory].title}
                    fill
                    sizes="80px"
                    quality={65}
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="home2-serif text-2xl text-[#1C1917]">
                    {EXPERIENCE_STORIES[selectedStory].title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#635C54]">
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
