import { Check, Infinity as InfinityIcon, Image as ImageIcon, PencilRuler, Type, X } from 'lucide-react';
import Image from '@/components/OptimizedImage';
import SpotlightCard from '@/components/home-shared/motion/SpotlightCard';
import Reveal from '@/components/home-shared/motion/Reveal';
import { UNLIMITED_CONTRAST, USP_ITEMS } from '@/lib/homepage-data';

const ICONS = [InfinityIcon, PencilRuler, Type, ImageIcon];

export default function Home1USP() {
  return (
    <section id="usp" className="home1-section-defer bg-[#09090B] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6 space-y-8">
            <Reveal>
              <p className="home1-mono text-xs uppercase tracking-[0.2em] text-[#D8C39E]">
                03 · Bespoke Craft &amp; True Unlimited
              </p>
              <h2 className="home1-serif mt-4 text-4xl leading-[1.06] text-[#F5F2EB] sm:text-5xl">
                Bukan Sekadar Tempel Logo.{' '}
                <span className="italic text-[#D8C39E]">Template Eksklusif</span> Sesuai Tema Acara.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#A19E95]">
                Kami tidak hanya mencetak foto; kami merancang souvenir bermerek yang menyatu dengan identitas wedding, wisuda, maupun corporate event Anda.
              </p>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2">
              {USP_ITEMS.map((item, idx) => {
                const Icon = ICONS[idx] || InfinityIcon;
                return (
                  <SpotlightCard
                    key={item.id}
                    spotlightColor="rgba(216, 195, 158, 0.14)"
                    className="rounded-2xl border border-white/10 bg-[#111115] p-5 transition-colors duration-200 hover:border-[#D8C39E]/35"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#D8C39E]">
                      <Icon size={18} />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-[#F5F2EB]">{item.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A19E95]">{item.desc}</p>
                  </SpotlightCard>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/12 bg-[#111115] p-4 sm:p-6">
              <div className="relative overflow-hidden rounded-2xl bg-[#09090B]">
                <Image
                  src="/komukuna-event/template-showcase.png"
                  alt="Komukuna Custom Templates Showcase"
                  width={1200}
                  height={1000}
                  sizes="(max-width: 768px) 92vw, 540px"
                  quality={75}
                  className="h-auto w-full object-contain"
                />
              </div>
              <div className="mt-4 flex items-center justify-between px-1">
                <span className="home1-mono text-[11px] uppercase tracking-[0.16em] text-[#D8C39E]">
                  100% Custom Frame Architecture
                </span>
                <span className="home1-mono text-[11px] text-[#A19E95]">4R · PHOTOSTRIP · 360°</span>
              </div>
            </div>

            {/* Clean Specification Comparison */}
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-red-400/20 bg-red-950/20 p-4">
                <p className="home1-mono inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-red-300">
                  <X size={13} /> Vendor Lain
                </p>
                <p className="mt-2 text-xs leading-relaxed text-red-100/80">
                  {UNLIMITED_CONTRAST.otherVendor}
                </p>
              </div>
              <div className="rounded-2xl border border-[#D8C39E]/35 bg-[#17171D] p-4">
                <p className="home1-mono inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#D8C39E]">
                  <Check size={13} className="text-[#E85C90]" /> Komukuna Booth
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#F5F2EB]">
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
