import { Check, X } from 'lucide-react';
import Image from '@/components/OptimizedImage';
import Reveal from '@/components/home-shared/motion/Reveal';
import { UNLIMITED_CONTRAST, USP_ITEMS } from '@/lib/homepage-data';

export default function Home2USP() {
  return (
    <section id="usp" className="home2-section-defer bg-[#F6F2EA] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Matted Gallery Frame */}
          <div className="lg:col-span-6">
            <div className="home2-polaroid-shadow rounded-[2rem] border border-[#E2D9C8] bg-[#FDFBF7] p-5 sm:p-7">
              <div className="overflow-hidden rounded-2xl bg-[#1B1715]">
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
              <div className="mt-4 flex items-center justify-between text-xs text-[#635C54]">
                <span className="font-semibold text-[#1C1917]">100% Custom Frame Design</span>
                <span>4R · Photostrip · Video Overlay</span>
              </div>
            </div>
          </div>

          {/* Right: Editorial USP + Contrast Ledger */}
          <div className="lg:col-span-6 space-y-7">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E244D]">
                Mengapa Komukuna Berbeda
              </p>
              <h2 className="home2-serif mt-3 text-4xl leading-[1.03] text-[#1C1917] sm:text-5xl">
                Bukan Sekadar Tempel Logo.{' '}
                <span className="italic text-[#8E244D]">Didesain Khusus</span> untuk Acara Anda.
              </h2>
            </Reveal>

            <div className="divide-y divide-[#E2D9C8] border-y border-[#E2D9C8]">
              {USP_ITEMS.map((item, idx) => (
                <div key={item.id} className="flex items-start gap-4 py-4">
                  <span className="home2-serif text-2xl italic text-[#8E244D]">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-[#1C1917]">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#635C54]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#E2D9C8] bg-[#EFE9DC] p-4">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8A3B3B]">
                  <X size={14} /> Vendor Lain
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#635C54]">
                  {UNLIMITED_CONTRAST.otherVendor}
                </p>
              </div>
              <div className="rounded-2xl border border-[#8E244D]/30 bg-[#FDFBF7] p-4">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8E244D]">
                  <Check size={14} /> Komukuna Booth
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#1C1917]">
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
