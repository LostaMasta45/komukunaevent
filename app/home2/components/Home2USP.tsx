import { Check, X } from 'lucide-react';
import Image from '@/components/OptimizedImage';
import Reveal from '@/components/home-shared/motion/Reveal';
import { UNLIMITED_CONTRAST, USP_ITEMS } from '@/lib/homepage-data';

export default function Home2USP() {
  return (
    <section id="usp" className="home2-section-defer bg-[#FAF9FC] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 lg:col-span-6">
            <div className="home2-polaroid-shadow rounded-3xl border border-[#E5DFEE] bg-white p-4 sm:p-6">
              <div className="overflow-hidden rounded-2xl bg-[#0F0F0F]">
                <Image
                  src="/komukuna-event/template-showcase.png"
                  alt="Komukuna Custom Templates Showcase"
                  width={1200}
                  height={1000}
                  sizes="(max-width: 768px) 92vw, 520px"
                  quality={75}
                  className="h-auto w-full object-contain"
                />
              </div>
              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5B5568]">
                <span className="font-semibold text-[#5D2E8E]">100% Custom Frame Design</span>
                <span>4R · Photostrip · Video Overlay</span>
              </div>
            </div>
          </div>

          <div className="min-w-0 space-y-6 lg:col-span-6">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B83267]">
                Mengapa Komukuna Berbeda
              </p>
              <h2 className="mt-2.5 text-[clamp(1.75rem,4.5vw,3rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[#14121A] text-balance">
                Bukan Sekadar Tempel Logo.{' '}
                <span className="text-[#5D2E8E]">Didesain Khusus</span> untuk Acara Anda.
              </h2>
            </Reveal>

            <div className="divide-y divide-[#E5DFEE] border-y border-[#E5DFEE]">
              {USP_ITEMS.map((item, idx) => (
                <div key={item.id} className="flex items-start gap-3.5 py-4">
                  <span className="text-sm font-extrabold text-[#E85C90] tabular-nums pt-0.5">
                    0{idx + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-[#14121A] sm:text-base">{item.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#5B5568] sm:text-sm">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-red-200 bg-red-50/70 p-4">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold text-red-700">
                  <X size={14} /> Vendor Lain
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-red-900/80">
                  {UNLIMITED_CONTRAST.otherVendor}
                </p>
              </div>
              <div className="rounded-2xl border border-[#E85C90]/35 bg-[#E85C90]/[0.06] p-4">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B83267]">
                  <Check size={14} className="text-[#E85C90]" /> Komukuna Booth
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#14121A]">
                  {UNLIMITED_CONTRAST.komukuna}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
