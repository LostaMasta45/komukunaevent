'use client';

import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import Image from '@/components/OptimizedImage';
import { HOME2_COPY } from '@/lib/homepage-data';

export default function Home2Services() {
  const [split, setSplit] = useState(50);

  return (
    <section id="kualitas" className="border-t border-[#E5DFEE] bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 5 Cols — Interactive Before/After Studio Lab */}
          <div className="min-w-0 lg:col-span-5">
            <div className="rounded-3xl border border-[#E5DFEE] bg-[#FAF9FC] p-3 shadow-[0_12px_32px_rgba(20,18,26,0.06)]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#F3EFF7] select-none">
                {/* Base: Final Custom Frame */}
                <Image
                  src="/komukuna-event/process/hasil-template12.png"
                  alt="Hasil akhir cetak 4R dengan bingkai maroon custom"
                  fill
                  sizes="(max-width: 1024px) 92vw, 40vw"
                  quality={78}
                  className="object-cover"
                />

                {/* Overlay Clipped: Raw DSLR Capture */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
                >
                  <Image
                    src="/komukuna-event/process/hasil-raw12.jpg"
                    alt="Foto mentah kamera DSLR sebelum masuk bingkai custom"
                    fill
                    sizes="(max-width: 1024px) 92vw, 40vw"
                    quality={78}
                    className="object-cover"
                  />
                </div>

                {/* Divider & Handle */}
                <div
                  className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)]"
                  style={{ left: `${split}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#E85C90] text-white shadow-lg">
                    <MoveHorizontal size={17} />
                  </div>
                </div>

                <span className="pointer-events-none absolute top-3 left-3 z-10 rounded-full bg-[#14121A]/75 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                  Raw DSLR
                </span>
                <span className="pointer-events-none absolute top-3 right-3 z-10 rounded-full bg-[#5D2E8E]/90 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                  Final Frame 4R
                </span>

                <input
                  type="range"
                  min={8}
                  max={92}
                  value={split}
                  onChange={(e) => setSplit(Number(e.target.value))}
                  aria-label="Geser perbandingan foto mentah DSLR dan hasil cetak frame custom"
                  className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
                />
              </div>

              <p className="mt-3 text-center text-xs font-medium text-[#5B5568]">
                Geser kiri atau kanan untuk membandingkan foto mentah &amp; frame custom
              </p>
            </div>
          </div>

          {/* Right 7 Cols — 4 Planner-Voice Benefits */}
          <div className="min-w-0 lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B83267]">
              {HOME2_COPY.labEyebrow}
            </p>
            <h2 className="mt-2 text-[clamp(1.65rem,4.4vw,2.75rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#14121A] text-balance">
              {HOME2_COPY.labHeading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5B5568] sm:text-base">
              {HOME2_COPY.labSub}
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {HOME2_COPY.benefits.map((b) => (
                <div
                  key={b.num}
                  className="rounded-2xl border border-[#E5DFEE] bg-[#FAF9FC] p-5 transition-colors hover:border-[#E85C90]/50"
                >
                  <span className="text-xs font-extrabold text-[#E85C90] tabular-nums">{b.num}</span>
                  <h3 className="mt-2 text-base font-bold text-[#14121A]">{b.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5B5568]">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
